const prisma = require('../config/database');

async function toggleFavorite(req, res, next) {
  try {
    const property_id = Number(req.params.propertyId);
    const property = await prisma.property.findUnique({ where: { id: property_id } });
    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    const existing = await prisma.favorite.findUnique({
      where: { user_id_property_id: { user_id: req.user.id, property_id } },
    });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      return res.json({ message: 'Removed from favorites.', is_favorite: false });
    }

    await prisma.favorite.create({
      data: { user_id: req.user.id, property_id },
    });
    res.status(201).json({ message: 'Added to favorites.', is_favorite: true });
  } catch (err) {
    next(err);
  }
}

async function getMyFavorites(req, res, next) {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { user_id: req.user.id },
      include: {
        property: {
          include: { images: true, owner: { select: { id: true, full_name: true } } },
        },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ favorites });
  } catch (err) {
    next(err);
  }
}

module.exports = { toggleFavorite, getMyFavorites };
