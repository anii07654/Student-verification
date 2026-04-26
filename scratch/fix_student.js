const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../server/models/User');
const StudentProfile = require('../server/models/StudentProfile');

dotenv.config();

async function fixStudent() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const user = await User.findOne({ email: 'test@test.com' });
        if (user) {
            const existing = await StudentProfile.findOne({ userId: user._id });
            if (!existing) {
                await StudentProfile.create({
                    userId: user._id,
                    enrollmentNo: 'ENR' + Math.floor(Math.random() * 100000),
                    course: 'B.Tech',
                    year: '3rd Year',
                    phone: '9999999999'
                });
                console.log('Created Student Profile');
            }
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

fixStudent();
