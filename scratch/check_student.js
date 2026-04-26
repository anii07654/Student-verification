const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../server/models/User');
const StudentProfile = require('../server/models/StudentProfile');

dotenv.config();

async function checkStudent() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const user = await User.findOne({ email: 'test@test.com' });
        if (user) {
            const profile = await StudentProfile.findOne({ userId: user._id });
            console.log('Student Profile:', profile);
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkStudent();
