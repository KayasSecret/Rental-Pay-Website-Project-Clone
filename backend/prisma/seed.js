require('dotenv').config();
const bcrypt = require('bcryptjs');
const prisma = require('../config/database');

async function main() {
  const passwordHash = await bcrypt.hash('Password@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@rentalpay.com' },
    update: {},
    create: {
      full_name: 'Admin User',
      email: 'admin@rentalpay.com',
      phone: '+91 90000 00001',
      password_hash: passwordHash,
      role: 'ADMIN',
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: 'kayas@rentalpay.com' },
    update: {},
    create: {
      full_name: 'Kayas Mishra',
      email: 'kayas@rentalpay.com',
      phone: '+91 90000 00002',
      password_hash: passwordHash,
      role: 'OWNER',
    },
  });

  const tenant = await prisma.user.upsert({
    where: { email: 'tenant@rentalpay.com' },
    update: {},
    create: {
      full_name: 'Sneha Goyal',
      email: 'tenant@rentalpay.com',
      phone: '+91 90000 00003',
      password_hash: passwordHash,
      role: 'TENANT',
    },
  });

  const existingCount = await prisma.property.count();
  if (existingCount === 0) {
    const seedProperties = [
      {
        title: 'Kayas Home',
        address: 'North Pateri, Satna',
        city: 'Satna',
        property_type: 'Independent House',
        bhk: '2BHK',
        floor: 'Ground Floor',
        monthly_rent: 29,
        img: '/assets/images/house-image/k1.jpg',
      },
      {
        title: 'Sneha & Kajal House',
        address: 'Gadhiya Tola, Satna',
        city: 'Satna',
        property_type: 'Apartment',
        bhk: '2BHK',
        floor: '1st Floor',
        monthly_rent: 23,
        img: '/assets/images/house-image/k2.jpg',
      },
      {
        title: 'Ritik House',
        address: 'Civil Line, Satna',
        city: 'Satna',
        property_type: 'Villa',
        bhk: '2BHK',
        floor: 'Ground Floor',
        monthly_rent: 59,
        img: '/assets/images/house-image/k3.jpg',
      },
      {
        title: 'Abhishek House',
        address: 'Mukhtyarganj, Satna',
        city: 'Satna',
        property_type: 'Apartment',
        bhk: '2BHK',
        floor: '2nd Floor',
        monthly_rent: 26,
        img: '/assets/images/house-image/k1.jpg',
      },
      {
        title: 'Ekta House',
        address: 'Bus Stand, Satna',
        city: 'Satna',
        property_type: 'Independent House',
        bhk: '2BHK',
        floor: '1st Floor',
        monthly_rent: 50,
        img: '/assets/images/house-image/k2.jpg',
      },
      {
        title: 'Shivangi House',
        address: 'Nazirabad, Satna',
        city: 'Satna',
        property_type: 'Apartment',
        bhk: '2BHK',
        floor: 'Ground Floor',
        monthly_rent: 40,
        img: '/assets/images/house-image/k3.jpg',
      },
    ];

    for (const item of seedProperties) {
      await prisma.property.create({
        data: {
          owner_id: owner.id,
          title: item.title,
          description: `${item.bhk} ${item.property_type} in ${item.address} with modern amenities and direct owner support.`,
          address: item.address,
          city: item.city,
          state: 'Madhya Pradesh',
          property_type: item.property_type,
          bhk: item.bhk,
          floor: item.floor,
          monthly_rent: item.monthly_rent,
          available_from: new Date(),
          status: 'AVAILABLE',
          images: {
            create: [
              { image_url: item.img, image_type: 'MAIN' },
              { image_url: '/assets/images/house-image/room-1.jpg', image_type: 'ROOM' },
              { image_url: '/assets/images/house-image/room-2.jpg', image_type: 'ROOM' },
              { image_url: '/assets/images/house-image/room-3.jpg', image_type: 'ROOM' },
            ],
          },
        },
      });
    }
  }

  console.log('Seed completed:', { admin: admin.email, owner: owner.email, tenant: tenant.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
