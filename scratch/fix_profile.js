const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../server/models/User');
const Institution = require('../server/models/Institution');

dotenv.config();

async function fixProfile() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const user = await User.findOne({ email: 'ranjannaman338@gmail.com' });
        if (!user) {
            console.log('User not found');
            process.exit(1);
        }

        const existingInst = await Institution.findOne({ userId: user._id });
        if (existingInst) {
            console.log('Profile already exists:', existingInst);
        } else {
            const newInst = await Institution.create({
                userId: user._id,
                name: user.name,
                code: 'INST' + Math.floor(Math.random() * 10000),
                address: 'Not provided',
                isVerified: true
            });
            console.log('Created new Institution profile:', newInst);
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

fixProfile();
