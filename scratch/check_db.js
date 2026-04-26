const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../server/models/User');
const Institution = require('../server/models/Institution');

dotenv.config();

async function checkUser() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const user = await User.findOne({ email: 'ranjannaman338@gmail.com' }); // Assuming this email based on previous context, or searching by name
        if (!user) {
            const allUsers = await User.find({}, 'name email role');
            console.log('Users found:', allUsers);
            process.exit(0);
        }

        console.log('User found:', user.name, user.role);

        if (user.role === 'institution') {
            const inst = await Institution.findOne({ userId: user._id });
            console.log('Institution Profile:', inst);
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkUser();
