const mongoose = require('mongoose');
const dotenv = require('dotenv');
const VerificationRequest = require('../server/models/VerificationRequest');

dotenv.config();

async function checkRequests() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const requests = await VerificationRequest.find({});
        console.log('Total Requests in DB:', requests.length);
        console.log(requests);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkRequests();
