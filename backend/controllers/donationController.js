const { z } = require('zod');
const prisma = require('../config/database');

const donationSchema = z.object({
  donor_name: z.string().trim().min(2).optional(),
  amount: z.coerce.number().positive('Donation amount must be greater than 0.'),
});

async function createDonation(req, res, next) {
  try {
    const data = donationSchema.parse(req.body);
    const payment_reference = `RP-DON-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    const donation = await prisma.donation.create({
      data: {
        user_id: req.user ? req.user.id : null,
        donor_name: data.donor_name || req.user?.full_name || 'Kind Supporter',
        amount: data.amount,
        payment_reference,
        status: 'COMPLETED',
      },
    });

    res.status(201).json({ message: 'Thank you for your donation!', donation });
  } catch (err) {
    next(err);
  }
}

async function getDonations(_req, res, next) {
  try {
    const donations = await prisma.donation.findMany({
      orderBy: { created_at: 'desc' },
      take: 20,
    });
    res.json({ donations });
  } catch (err) {
    next(err);
  }
}

module.exports = { createDonation, getDonations };
