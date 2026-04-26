const mongoose = require('mongoose');
const dotenv = require('dotenv');
const VerificationRequest = require('../server/models/VerificationRequest');

dotenv.config();

async function seedRequest() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        const studentId = '69ec5600d1aaf8ad353c10c2'; // test@test.com
        const institutionId = '69ec5a5ad95579acbde731ab'; // Naman Ranjan
        
        await VerificationRequest.create({
            studentId,
            institutionId,
            status: 'pending',
            remarks: 'Requesting verification for Merit Scholarship',
            idProofPath: 'uploads/dummy-id.pdf',
            admissionProofPath: 'uploads/dummy-admission.pdf'
        });
        
        console.log('Dummy request created successfully');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedRequest();
