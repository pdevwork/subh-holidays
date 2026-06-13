/**
 * Database Seeder for Subh Holidays
 * Run: node seeds/seed.js
 * 
 * Seeds sample packages and a default admin user
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Package = require('../models/Package');
const User = require('../models/User');

const samplePackages = [
  {
    title: 'Magical Goa Beach Getaway',
    destination: 'Goa, India',
    description: 'Experience the vibrant beaches, nightlife, and Portuguese heritage of Goa. From the golden sands of Calangute to the historic churches of Old Goa, this package covers the best of India\'s party capital. Enjoy water sports, seafood feasts, and stunning sunsets.',
    duration: '4 Days / 3 Nights',
    price: 12999,
    discountPrice: 9999,
    category: 'domestic',
    highlights: ['North & South Goa Sightseeing', 'Water Sports Adventure', 'Dudhsagar Falls Excursion', 'Cruise Dinner on Mandovi River', 'Spice Plantation Visit'],
    inclusions: ['3-Star Hotel Accommodation', 'Daily Breakfast & Dinner', 'Airport/Station Transfers', 'Sightseeing by AC Vehicle', 'All Entry Tickets'],
    exclusions: ['Airfare/Train Tickets', 'Lunch', 'Personal Expenses', 'Water Sports (Optional)'],
    images: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', 'https://images.unsplash.com/photo-1587922546307-776227941871?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Kashmir Paradise Tour',
    destination: 'Srinagar, Kashmir',
    description: 'Discover the heaven on earth! Cruise on Dal Lake in a traditional Shikara, explore the Mughal Gardens, and witness the breathtaking beauty of Pahalgam and Gulmarg. Snow-capped mountains, lush valleys, and warm Kashmiri hospitality await.',
    duration: '6 Days / 5 Nights',
    price: 22999,
    discountPrice: 18999,
    category: 'domestic',
    highlights: ['Shikara Ride on Dal Lake', 'Mughal Gardens Visit', 'Gulmarg Gondola Ride', 'Pahalgam Valley Excursion', 'Houseboat Stay Experience'],
    inclusions: ['Deluxe Hotel + 1 Night Houseboat', 'All Meals (Breakfast, Lunch, Dinner)', 'Airport Transfers', 'Sightseeing by Private Vehicle', 'Pony Ride in Pahalgam'],
    exclusions: ['Airfare', 'Gondola Phase 2 Ticket', 'Personal Shopping', 'Travel Insurance'],
    images: ['https://images.unsplash.com/photo-1597074866923-dc0589150e95?w=800', 'https://images.unsplash.com/photo-1596786635850-f2dce1eba44e?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Enchanting Kerala Backwaters',
    destination: 'Kerala, India',
    description: 'God\'s Own Country beckons! Glide through serene backwaters on a luxury houseboat, explore tea gardens in Munnar, spot wildlife in Periyar, and relax on Kovalam beaches. A journey through lush green landscapes and rich culture.',
    duration: '7 Days / 6 Nights',
    price: 25999,
    discountPrice: 21499,
    category: 'domestic',
    highlights: ['Alleppey Houseboat Cruise', 'Munnar Tea Gardens', 'Periyar Wildlife Sanctuary', 'Kovalam Beach Relaxation', 'Kathakali Dance Show', 'Ayurvedic Spa Session'],
    inclusions: ['Premium Hotels + 1 Night Houseboat', 'Daily Breakfast', 'All Transfers by AC Vehicle', 'Boat Rides', 'Entry Tickets'],
    exclusions: ['Airfare', 'Lunch & Dinner', 'Personal Expenses', 'Optional Activities'],
    images: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Royal Rajasthan Heritage Tour',
    destination: 'Rajasthan, India',
    description: 'Immerse yourself in the land of kings! Explore the majestic forts of Jaipur, the blue city of Jodhpur, the romantic lakes of Udaipur, and the golden dunes of Jaisalmer. A royal journey through India\'s most colorful state.',
    duration: '8 Days / 7 Nights',
    price: 28999,
    discountPrice: 23999,
    category: 'domestic',
    highlights: ['Amber Fort Elephant Ride', 'Desert Safari in Jaisalmer', 'Lake Pichola Boat Ride', 'Mehrangarh Fort Visit', 'Cultural Folk Evening', 'Havelis of Jaisalmer'],
    inclusions: ['Heritage Hotel Accommodation', 'Daily Breakfast & Dinner', 'AC Vehicle Throughout', 'Camel Safari', 'All Monument Entry Fees', 'English Speaking Guide'],
    exclusions: ['Airfare/Train', 'Lunch', 'Camera Fees at Monuments', 'Tips & Gratuities'],
    images: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Manali & Shimla Hill Station Escape',
    destination: 'Himachal Pradesh, India',
    description: 'Beat the heat with a refreshing Himalayan retreat! Enjoy snow-capped peaks in Manali, colonial charm in Shimla, adventure sports in Solang Valley, and scenic drives through pine forests.',
    duration: '5 Days / 4 Nights',
    price: 14999,
    discountPrice: 11999,
    category: 'domestic',
    highlights: ['Solang Valley Adventure', 'Rohtang Pass (Subject to Availability)', 'Mall Road Shimla Walk', 'Hadimba Temple Visit', 'Kufri Snow Point'],
    inclusions: ['3-Star Hotel Stay', 'Daily Breakfast', 'Volvo Bus Transfers from Delhi', 'Sightseeing by Private Cab', 'All Permits'],
    exclusions: ['Lunch & Dinner', 'Adventure Sports Charges', 'Personal Expenses', 'Rohtang Pass Permit Fee'],
    images: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800'],
    featured: false,
    isActive: true,
  },
  {
    title: 'Exotic Thailand Adventure',
    destination: 'Bangkok & Pattaya, Thailand',
    description: 'Explore the Land of Smiles! From the magnificent temples of Bangkok to the vibrant nightlife of Pattaya, experience Thai culture, cuisine, and beaches. Includes the famous Coral Island and Safari World.',
    duration: '5 Days / 4 Nights',
    price: 32999,
    discountPrice: 27999,
    category: 'international',
    highlights: ['Grand Palace & Wat Pho', 'Coral Island by Speedboat', 'Safari World & Marine Park', 'Gems Gallery Visit', 'Alcazar Cabaret Show', 'Floating Market Tour'],
    inclusions: ['4-Star Hotel Accommodation', 'Daily Breakfast', 'Airport Transfers', 'All Tours with English Guide', 'Speedboat to Coral Island'],
    exclusions: ['Visa Fee', 'Travel Insurance', 'Lunch & Dinner', 'Personal Shopping'],
    images: ['https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800', 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Dazzling Dubai Experience',
    destination: 'Dubai, UAE',
    description: 'Discover the city of superlatives! Visit the world\'s tallest building Burj Khalifa, shop at mega malls, enjoy a desert safari with BBQ dinner, and cruise along Dubai Marina. A blend of modern luxury and Arabian heritage.',
    duration: '5 Days / 4 Nights',
    price: 45999,
    discountPrice: 38999,
    category: 'international',
    highlights: ['Burj Khalifa 124th Floor', 'Desert Safari with BBQ Dinner', 'Dubai Marina Dhow Cruise', 'Dubai Mall & Aquarium', 'Miracle Garden Visit', 'Abu Dhabi City Tour'],
    inclusions: ['4-Star Hotel near Metro', 'Daily Breakfast', 'Airport Transfers', 'Desert Safari with BBQ', 'Dhow Cruise Dinner', 'Half-Day City Tour'],
    exclusions: ['Visa Fee', 'Airfare', 'Lunch', 'Burj Khalifa Ticket', 'Travel Insurance'],
    images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800', 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800'],
    featured: true,
    isActive: true,
  },
  {
    title: 'Bali Island Paradise',
    destination: 'Bali, Indonesia',
    description: 'Discover the magical island of Bali! From ancient temples and terraced rice paddies to pristine beaches and vibrant nightlife. Experience the perfect blend of culture, nature, and relaxation in this tropical paradise.',
    duration: '6 Days / 5 Nights',
    price: 39999,
    discountPrice: 34999,
    category: 'international',
    highlights: ['Tanah Lot Temple Sunset', 'Ubud Rice Terraces', 'Kintamani Volcano View', 'Seminyak Beach', 'Water Sports at Nusa Dua', 'Balinese Dance Performance'],
    inclusions: ['4-Star Villa/Hotel Stay', 'Daily Breakfast', 'Airport Transfers', 'Full-Day Tours with Guide', 'Boat Trip to Nusa Penida'],
    exclusions: ['Visa on Arrival Fee', 'Airfare', 'Lunch & Dinner', 'Water Sports Charges'],
    images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800'],
    featured: false,
    isActive: true,
  },
  {
    title: 'Andaman Islands Tropical Escape',
    destination: 'Port Blair & Havelock, Andaman',
    description: 'Escape to the pristine beaches of Andaman! Crystal clear waters, coral reefs, and tropical forests await. Visit the historic Cellular Jail, snorkel at Elephant Beach, and relax on the world-famous Radhanagar Beach.',
    duration: '5 Days / 4 Nights',
    price: 19999,
    discountPrice: 16499,
    category: 'domestic',
    highlights: ['Cellular Jail Light & Sound Show', 'Radhanagar Beach', 'Snorkeling at Elephant Beach', 'Ross Island Heritage Walk', 'Glass Bottom Boat Ride', 'Scuba Diving (Optional)'],
    inclusions: ['Resort Accommodation', 'Daily Breakfast', 'Ferry Transfers', 'Sightseeing Tours', 'Snorkeling Equipment'],
    exclusions: ['Airfare', 'Lunch & Dinner', 'Scuba Diving', 'Water Sports', 'Personal Expenses'],
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800'],
    featured: false,
    isActive: true,
  },
  {
    title: 'Singapore City Highlights',
    destination: 'Singapore',
    description: 'The Lion City awaits! Explore futuristic Gardens by the Bay, thrill at Universal Studios, shop on Orchard Road, and savor hawker center cuisine. A compact yet incredible destination for families and couples.',
    duration: '4 Days / 3 Nights',
    price: 35999,
    discountPrice: 29999,
    category: 'international',
    highlights: ['Gardens by the Bay & Cloud Forest', 'Universal Studios Singapore', 'Sentosa Island', 'Marina Bay Sands SkyPark', 'Night Safari', 'Merlion Park & River Cruise'],
    inclusions: ['3-Star Hotel near MRT', 'Daily Breakfast', 'Airport Transfers', 'City Tour', 'Universal Studios Ticket', 'Sentosa Entry'],
    exclusions: ['Visa Fee', 'Airfare', 'Lunch & Dinner', 'Night Safari Ticket', 'Personal Shopping'],
    images: ['https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800', 'https://images.unsplash.com/photo-1496939376851-89342e90adcd?w=800'],
    featured: false,
    isActive: true,
  },
];

const defaultAdmin = {
  name: 'Shailesh Machhi',
  email: 'admin@subhholidays.com',
  password: 'admin123',
  role: 'admin',
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/subh-holidays';
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Package.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Seed packages
    const packages = await Package.insertMany(samplePackages);
    console.log(`📦 Seeded ${packages.length} holiday packages`);

    // Seed admin user
    const admin = await User.create(defaultAdmin);
    console.log(`👤 Created admin user: ${admin.email}`);
    console.log('   Password: admin123 (change this immediately!)');

    console.log('\n🎉 Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login Credentials:');
    console.log(`  Email:    ${defaultAdmin.email}`);
    console.log(`  Password: ${defaultAdmin.password}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
