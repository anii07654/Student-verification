require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./server/models/User');
const Institution = require('./server/models/Institution');
const connectDB = require('./server/config/db');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Clear existing data
        await User.deleteMany();
        await Institution.deleteMany();

        // Create Admin
        const admin = await User.create({
            name: 'System Admin',
            email: 'admin@scholarship.com',
            password: 'password123',
            role: 'admin'
        });

        // Create Sample Institution User
        const instUser = await User.create({
            name: 'State University',
            email: 'inst@college.edu',
            password: 'password123',
            role: 'institution'
        });

        // Create Sample Institution Profile
        await Institution.create({
            userId: instUser._id,
            name: 'State University',
            code: 'INST001',
            address: '123 College St, Cityville',
            isVerified: true
        });

        // Create Sample Student User
        await User.create({
            name: 'John Doe',
            email: 'student@example.com',
            password: 'password123',
            role: 'student'
        });

        console.log('Data Imported Successfully!');
        console.log('Admin:', 'admin@scholarship.com', 'password123');
        console.log('Institution:', 'inst@college.edu', 'password123');
        console.log('Student:', 'student@example.com', 'password123');

        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();
