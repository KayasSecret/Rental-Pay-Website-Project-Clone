const { z } = require('zod');
const prisma = require('../config/database');

const enquirySchema = z.object({
  property_id: z.coerce.number().int().positive(),
  visitor_name: z.string().trim().min(2).optional(),
  visitor_email: z.string().trim().email().optional(),
  visitor_phone: z.string().trim().optional(),
  message: z.string().trim().min(5, 'Message must be at least 5 characters.'),
});

async function createEnquiry(req, res, next) {
  try {
    const data = enquirySchema.parse(req.body);
    const property = await prisma.property.findUnique({ where: { id: data.property_id } });
    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        property_id: property.id,
        owner_id: property.owner_id,
        tenant_id: req.user ? req.user.id : null,
        visitor_name: data.visitor_name || req.user?.full_name || 'Guest',
        visitor_email: data.visitor_email || req.user?.email || null,
        visitor_phone: data.visitor_phone || req.user?.phone || null,
        message: data.message,
      },
      include: {
        property: { select: { id: true, title: true, address: true } },
      },
    });

    res.status(201).json({ message: 'Enquiry sent to property owner.', enquiry });
  } catch (err) {
    next(err);
  }
}

async function getMyEnquiries(req, res, next) {
  try {
    const enquiries = await prisma.enquiry.findMany({
      where: { tenant_id: req.user.id },
      include: {
        property: { select: { id: true, title: true, address: true, monthly_rent: true } },
        owner: { select: { id: true, full_name: true, email: true, phone: true } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
}

async function getOwnerEnquiries(req, res, next) {
  try {
    const where = req.user.role === 'ADMIN' ? {} : { owner_id: req.user.id };
    const enquiries = await prisma.enquiry.findMany({
      where,
      include: {
        property: { select: { id: true, title: true, address: true } },
        tenant: { select: { id: true, full_name: true, email: true, phone: true } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
}

async function updateEnquiryStatus(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { status } = z.object({ status: z.enum(['PENDING', 'RESPONDED', 'CLOSED']) }).parse(req.body);

    const existing = await prisma.enquiry.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Enquiry not found.' });
    }
    if (existing.owner_id !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Not authorized to update this enquiry.' });
    }

    const enquiry = await prisma.enquiry.update({ where: { id }, data: { status } });
    res.json({ message: 'Enquiry status updated.', enquiry });
  } catch (err) {
    next(err);
  }
}

module.exports = { createEnquiry, getMyEnquiries, getOwnerEnquiries, updateEnquiryStatus };
