const mongoose = require('mongoose');
const VerificationRequest = require('../server/models/VerificationRequest');
require('dotenv').config({ path: './.env' });

const updateRequests = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const result = await VerificationRequest.updateMany({ status: 'pending' }, { status: 'approved' });
        console.log(`Updated ${result.modifiedCount} requests to approved.`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

updateRequests();
