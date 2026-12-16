const { z } = require('zod');
const prisma = require('../config/database');
const { uploadImageBuffer, deleteImageAsset } = require('../services/uploadService');

const propertySchema = z.object({
  title: z.string().trim().min(2, 'Property title is required.'),
  description: z.string().trim().optional(),
  address: z.string().trim().min(2, 'Address is required.'),
  city: z.string().trim().optional().default('Satna'),
  state: z.string().trim().optional().default('Madhya Pradesh'),
  property_type: z.string().trim().optional().default('Apartment'),
  bhk: z.string().trim().min(1, 'BHK configuration is required.'),
  floor: z.string().trim().optional().default('Ground'),
  monthly_rent: z.coerce.number().positive('Monthly rent must be a positive number.'),
  available_from: z.string().optional(),
  status: z.enum(['AVAILABLE', 'PENDING', 'RENTED', 'REJECTED']).optional(),
});

async function createProperty(req, res, next) {
  try {
    const parsed = propertySchema.parse(req.body);

    const mainFiles = req.files?.house_img || [];
    const roomFiles = req.files?.room_img || [];

    const uploadedImages = [];
    for (const file of mainFiles.slice(0, 1)) {
      const uploaded = await uploadImageBuffer(file);
      uploadedImages.push({ ...uploaded, image_type: 'MAIN' });
    }
    for (const file of roomFiles.slice(0, 6)) {
      const uploaded = await uploadImageBuffer(file);
      uploadedImages.push({ ...uploaded, image_type: 'ROOM' });
    }

    const property = await prisma.property.create({
      data: {
        owner_id: req.user.id,
        title: parsed.title,
        description: parsed.description || `${parsed.bhk} ${parsed.property_type} located at ${parsed.address}, ${parsed.city}.`,
        address: parsed.address,
        city: parsed.city,
        state: parsed.state,
        property_type: parsed.property_type,
        bhk: parsed.bhk,
        floor: parsed.floor,
        monthly_rent: parsed.monthly_rent,
        available_from: parsed.available_from ? new Date(parsed.available_from) : new Date(),
        status: 'AVAILABLE',
        images: { create: uploadedImages },
      },
      include: {
        images: true,
        owner: { select: { id: true, full_name: true, email: true, phone: true } },
      },
    });

    res.status(201).json({ message: 'Property created successfully.', property });
  } catch (err) {
    next(err);
  }
}

async function getProperties(req, res, next) {
  try {
    const {
      search = '',
      location = '',
      maxPrice,
      minPrice,
      bhk = '',
      property_type = '',
      status = 'AVAILABLE',
      sort = 'latest',
      page = 1,
      limit = 12,
      ownerOnly,
    } = req.query;

    const where = {};

    if (ownerOnly === 'true' && req.user) {
      where.owner_id = req.user.id;
    } else if (status && status !== 'ALL') {
      where.status = status;
    }

    if (search.trim()) {
      where.OR = [
        { title: { contains: search.trim() } },
        { address: { contains: search.trim() } },
        { city: { contains: search.trim() } },
        { bhk: { contains: search.trim() } },
      ];
    }

    if (location.trim()) {
      where.AND = where.AND || [];
      where.AND.push({
        OR: [{ address: { contains: location.trim() } }, { city: { contains: location.trim() } }],
      });
    }

    if (bhk.trim()) {
      where.bhk = { contains: bhk.trim() };
    }

    if (property_type.trim()) {
      where.property_type = { contains: property_type.trim() };
    }

    if (minPrice || maxPrice) {
      where.monthly_rent = {};
      if (minPrice) where.monthly_rent.gte = Number(minPrice);
      if (maxPrice) where.monthly_rent.lte = Number(maxPrice);
    }

    let orderBy = { created_at: 'desc' };
    if (sort === 'price-asc') orderBy = { monthly_rent: 'asc' };
    if (sort === 'price-desc') orderBy = { monthly_rent: 'desc' };

    const take = Math.min(Math.max(Number(limit) || 12, 1), 50);
    const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        orderBy,
        skip,
        take,
        include: {
          images: true,
          owner: { select: { id: true, full_name: true } },
        },
      }),
      prisma.property.count({ where }),
    ]);

    let favoriteIds = new Set();
    if (req.user) {
      const favs = await prisma.favorite.findMany({
        where: { user_id: req.user.id },
        select: { property_id: true },
      });
      favoriteIds = new Set(favs.map((f) => f.property_id));
    }

    const enriched = properties.map((p) => ({
      ...p,
      is_favorite: favoriteIds.has(p.id),
    }));

    res.json({
      properties: enriched,
      pagination: {
        total,
        page: Math.max(Number(page) || 1, 1),
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getPropertyById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid property ID.' });
    }

    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        images: true,
        owner: { select: { id: true, full_name: true, email: true, phone: true } },
      },
    });

    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    res.json({ property });
  } catch (err) {
    next(err);
  }
}

async function updateProperty(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    if (existing.owner_id !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'You are not authorized to edit this property.' });
    }

    const parsed = propertySchema.partial().parse(req.body);
    const updated = await prisma.property.update({
      where: { id },
      data: {
        ...parsed,
        available_from: parsed.available_from ? new Date(parsed.available_from) : undefined,
      },
      include: { images: true },
    });

    res.json({ message: 'Property updated successfully.', property: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteProperty(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.property.findUnique({
      where: { id },
      include: { images: true },
    });
    if (!existing) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    if (existing.owner_id !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'You are not authorized to delete this property.' });
    }

    for (const img of existing.images) {
      await deleteImageAsset(img);
    }

    await prisma.property.delete({ where: { id } });
    res.json({ message: 'Property deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};
