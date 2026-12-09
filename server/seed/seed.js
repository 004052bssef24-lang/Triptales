
require('dotenv').config();

const mongoose = require('mongoose');
const Category = require('../models/Category');
const Destination = require('../models/Destination');

const categories = [
  {
    name: 'Mountains',
    description: 'Beautiful mountain destinations'
  },
  {
    name: 'Cities',
    description: 'Historical and modern cities'
  },
  {
    name: 'Valleys',
    description: 'Beautiful valleys and natural landscapes'
  },
  {
    name: 'Coastal',
    description: 'Beaches and coastal destinations'
  }
];

const destinations = [
  {
    name: 'Hunza',
    region: 'Gilgit-Baltistan',
    category: 'Mountains',
    description: 'Hunza is famous for its beautiful mountains, peaceful environment, historic forts and breathtaking views.',
    images: [
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'
    ],
    attractions: ['Baltit Fort', 'Altit Fort', 'Attabad Lake', 'Passu Cones'],
    activities: ['Mountain sightseeing', 'Photography', 'Boating', 'Hiking'],
    estimatedCost: {
      transport: 5000,
      accommodation: 4000,
      food: 2500,
      activities: 2000
    }
  },
  {
    name: 'Skardu',
    region: 'Gilgit-Baltistan',
    category: 'Mountains',
    description: 'Skardu is a beautiful tourist destination known for lakes, mountains and scenic landscapes.',
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
    ],
    attractions: ['Shangrila Lake', 'Upper Kachura Lake', 'Shigar Fort', 'Deosai'],
    activities: ['Camping', 'Boating', 'Photography', 'Sightseeing'],
    estimatedCost: {
      transport: 6000,
      accommodation: 4500,
      food: 2500,
      activities: 2000
    }
  },
  {
    name: 'Murree',
    region: 'Punjab',
    category: 'Mountains',
    description: 'Murree is a popular hill station known for its cool weather, green hills and beautiful scenery.',
    images: [
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e'
    ],
    attractions: ['Mall Road', 'Patriata', 'Kashmir Point', 'Pindi Point'],
    activities: ['Chairlift ride', 'Shopping', 'Sightseeing'],
    estimatedCost: {
      transport: 2000,
      accommodation: 3500,
      food: 2000,
      activities: 1500
    }
  },
  {
    name: 'Lahore',
    region: 'Punjab',
    category: 'Cities',
    description: 'Lahore is famous for its rich history, beautiful architecture, gardens and traditional food.',
    images: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5'
    ],
    attractions: ['Badshahi Mosque', 'Lahore Fort', 'Minar-e-Pakistan', 'Shalimar Gardens'],
    activities: ['Historical tours', 'Food exploration', 'Shopping', 'Photography'],
    estimatedCost: {
      transport: 1000,
      accommodation: 3000,
      food: 2000,
      activities: 1000
    }
  },
  {
    name: 'Islamabad',
    region: 'Islamabad',
    category: 'Cities',
    description: 'Islamabad is the capital of Pakistan, known for its greenery, peaceful environment and beautiful landmarks.',
    images: [
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390'
    ],
    attractions: ['Faisal Mosque', 'Daman-e-Koh', 'Pakistan Monument', 'Rawal Lake'],
    activities: ['Hiking', 'Sightseeing', 'Photography', 'Shopping'],
    estimatedCost: {
      transport: 1000,
      accommodation: 4000,
      food: 2000,
      activities: 1000
    }
  },
  {
    name: 'Swat',
    region: 'Khyber Pakhtunkhwa',
    category: 'Valleys',
    description: 'Swat Valley is known for its rivers, green mountains, waterfalls and beautiful natural scenery.',
    images: [
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8'
    ],
    attractions: ['Malam Jabba', 'Mingora', 'Kalam Valley', 'Mahodand Lake'],
    activities: ['Skiing', 'Hiking', 'Fishing', 'Sightseeing'],
    estimatedCost: {
      transport: 3000,
      accommodation: 3000,
      food: 2000,
      activities: 1500
    }
  },
  {
    name: 'Naran',
    region: 'Khyber Pakhtunkhwa',
    category: 'Valleys',
    description: 'Naran is a scenic valley famous for beautiful lakes, rivers and surrounding mountains.',
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
    ],
    attractions: ['Saif-ul-Malook Lake', 'Lulusar Lake', 'Babusar Top'],
    activities: ['Jeep rides', 'Boating', 'Photography', 'Hiking'],
    estimatedCost: {
      transport: 3500,
      accommodation: 3000,
      food: 2000,
      activities: 1500
    }
  },
  {
    name: 'Gwadar',
    region: 'Balochistan',
    category: 'Coastal',
    description: 'Gwadar is a coastal city known for its beaches, blue sea and beautiful coastal landscapes.',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
    ],
    attractions: ['Gwadar Port', 'Hammerhead', 'Koh-e-Batil'],
    activities: ['Beach visits', 'Photography', 'Sightseeing'],
    estimatedCost: {
      transport: 4000,
      accommodation: 3500,
      food: 2000,
      activities: 1500
    }
  }
];

async function seedDatabase() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from server/.env');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');

    // Create categories or reuse existing ones
    const categoryMap = {};

    for (const item of categories) {
      const category = await Category.findOneAndUpdate(
        { name: item.name },
        { $set: item },
        { new: true, upsert: true, runValidators: true }
      );

      categoryMap[item.name] = category._id;
    }

    // Insert or update destinations
    for (const item of destinations) {
      const { category, ...destinationData } = item;

      await Destination.findOneAndUpdate(
        { name: item.name },
        {
          $set: {
            ...destinationData,
            category: categoryMap[category]
          }
        },
        { new: true, upsert: true, runValidators: true }
      );

      console.log(`Added/updated: ${item.name}`);
    }

    console.log('\nDestination seeding completed!');
    console.log(`Total destinations: ${destinations.length}`);
    console.log(`Total categories: ${categories.length}`);

  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
