const { z } = require('zod');
const prisma = require('../config/database');

async function getStats(_req, res, next) {
  try {
    const [
      totalUsers,
      totalProperties,
      availableProperties,
      pendingProperties,
      totalEnquiries,
      totalBookings,
      recentEnquiries,
      recentBookings,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.property.count(),
      prisma.property.count({ where: { status: 'AVAILABLE' } }),
      prisma.property.count({ where: { status: 'PENDING' } }),
      prisma.enquiry.count(),
      prisma.booking.count(),
      prisma.enquiry.findMany({
        take: 5,
        orderBy: { created_at: 'desc' },
        include: { property: { select: { title: true } } },
      }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { created_at: 'desc' },
        include: {
          property: { select: { title: true } },
          tenant: { select: { full_name: true } },
        },
      }),
    ]);

    res.json({
      stats: {
        totalUsers,
        totalProperties,
        availableProperties,
        pendingProperties,
        totalEnquiries,
        totalBookings,
      },
      recentActivity: {
        recentEnquiries,
        recentBookings,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getAllUsers(_req, res, next) {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, full_name: true, email: true, phone: true, role: true, created_at: true },
      orderBy: { created_at: 'desc' },
    });
    res.json({ users });
  } catch (err) {
    next(err);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { role } = z.object({ role: z.enum(['ADMIN', 'OWNER', 'TENANT']) }).parse(req.body);
    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, full_name: true, email: true, role: true },
    });
    res.json({ message: 'User role updated.', user });
  } catch (err) {
    next(err);
  }
}

async function getAllProperties(_req, res, next) {
  try {
    const properties = await prisma.property.findMany({
      include: {
        images: true,
        owner: { select: { id: true, full_name: true, email: true } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ properties });
  } catch (err) {
    next(err);
  }
}

async function updatePropertyStatus(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { status } = z.object({ status: z.enum(['AVAILABLE', 'PENDING', 'RENTED', 'REJECTED']) }).parse(req.body);
    const property = await prisma.property.update({ where: { id }, data: { status } });
    res.json({ message: 'Property status updated.', property });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStats,
  getAllUsers,
  updateUserRole,
  getAllProperties,
  updatePropertyStatus,
};
