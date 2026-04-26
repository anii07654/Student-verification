const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../server/models/User');
const StudentProfile = require('../server/models/StudentProfile');
const Institution = require('../server/models/Institution');
const VerificationRequest = require('../server/models/VerificationRequest');

dotenv.config();

const studentNames = [
    'Rahul Sharma', 'Priya Patel', 'Aman Singh', 'Neha Gupta', 'Vikram Joshi',
    'Anjali Verma', 'Rohan Das', 'Sanya Malhotra', 'Karan Mehra', 'Ishita Iyer',
    'Arjun Kapoor', 'Siddharth Roy', 'Kavita Reddy', 'Manish Pandey', 'Pooja Hegde'
];

async function masterSeed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for Master Seeding...');

        const inst = await Institution.findOne({ code: 'INST1917' }); // Your institution
        if (!inst) {
            console.log('Institution not found! Run fix_profile first.');
            process.exit(1);
        }

        // 1. Create a bunch of Students if they don't exist
        console.log('Creating students...');
        const studentIds = [];
        for (const name of studentNames) {
            const email = name.toLowerCase().replace(' ', '.') + '@university.edu';
            let user = await User.findOne({ email });
            
            if (!user) {
                user = await User.create({
                    name,
                    email,
                    password: 'password123',
                    role: 'student'
                });
                
                await StudentProfile.create({
                    userId: user._id,
                    enrollmentNo: 'ENR' + Math.floor(Math.random() * 1000000).toString(16).toUpperCase(),
                    course: 'B.Tech CS',
                    year: '3rd Year',
                    phone: '98765' + Math.floor(Math.random() * 100000)
                });
            }
            studentIds.push(user._id);
        }

        // 2. Clear old requests to avoid duplicates for this test
        await VerificationRequest.deleteMany({ institutionId: inst._id });

        // 3. Create 40+ Requests with varying dates and statuses
        console.log('Generating 40+ requests...');
        const statuses = ['approved', 'approved', 'approved', 'pending', 'pending', 'rejected'];
        
        for (let i = 0; i < 45; i++) {
            const studentId = studentIds[Math.floor(Math.random() * studentIds.length)];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            
            // Random date within last 7 days
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 7));
            
            await VerificationRequest.create({
                studentId,
                institutionId: inst._id,
                status,
                remarks: status === 'approved' ? 'Verified with original marksheets' : 'Pending physical verification',
                idProofPath: 'uploads/dummy-id.pdf',
                admissionProofPath: 'uploads/dummy-admission.pdf',
                createdAt: date,
                updatedAt: date
            });
        }

        console.log('Master Seeding Complete! Refresh your dashboard.');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

masterSeed();
