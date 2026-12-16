const { z } = require('zod');
const prisma = require('../config/database');

const bookingSchema = z.object({
  property_id: z.coerce.number().int().positive(),
  booking_date: z.string().min(1, 'Visit/booking date is required.'),
  adults: z.coerce.number().int().min(1).default(1),
  children: z.coerce.number().int().min(0).default(0),
  profession: z.string().trim().optional(),
  is_family: z.boolean().optional().default(true),
});

async function createBooking(req, res, next) {
  try {
    const data = bookingSchema.parse(req.body);
    const property = await prisma.property.findUnique({ where: { id: data.property_id } });
    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    const booking = await prisma.booking.create({
      data: {
        property_id: property.id,
        tenant_id: req.user.id,
        booking_date: new Date(data.booking_date),
        adults: data.adults,
        children: data.children,
        profession: data.profession || null,
        is_family: data.is_family,
      },
      include: {
        property: { select: { id: true, title: true, address: true } },
      },
    });

    res.status(201).json({ message: 'Visit/booking request submitted.', booking });
  } catch (err) {
    next(err);
  }
}

async function getMyBookings(req, res, next) {
  try {
    const bookings = await prisma.booking.findMany({
      where: { tenant_id: req.user.id },
      include: {
        property: { select: { id: true, title: true, address: true, monthly_rent: true } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

async function getOwnerBookings(req, res, next) {
  try {
    const where = req.user.role === 'ADMIN' ? {} : { property: { owner_id: req.user.id } };
    const bookings = await prisma.booking.findMany({
      where,
      include: {
        property: { select: { id: true, title: true, address: true } },
        tenant: { select: { id: true, full_name: true, email: true, phone: true } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

async function updateBookingStatus(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { status } = z.object({ status: z.enum(['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']) }).parse(req.body);

    const existing = await prisma.booking.findUnique({
      where: { id },
      include: { property: true },
    });
    if (!existing) {
      return res.status(404).json({ error: 'Booking request not found.' });
    }

    const isOwner = existing.property.owner_id === req.user.id;
    const isTenantCancelling = existing.tenant_id === req.user.id && status === 'CANCELLED';

    if (!isOwner && !isTenantCancelling && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Not authorized to modify this booking.' });
    }

    const booking = await prisma.booking.update({ where: { id }, data: { status } });
    res.json({ message: 'Booking status updated.', booking });
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, getMyBookings, getOwnerBookings, updateBookingStatus };
