
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const Inquiry = require('./models/Inquiry');
const MenuItem = require('./models/MenuItem');

dotenv.config();

const addSampleData = async () => {
    try {
        await connectDB();

        await Inquiry.create({
            name: 'Rahul Sharma',
            email: 'rahul@gmail.com',
            phone: '9876543210',
            message: 'I want to enquire about a birthday cake.'
        });

        await MenuItem.create({
            name: 'Chocolate Cake',
            description: 'Delicious chocolate cake',
            category: 'Cakes',
            price: 450,
            image: '',
            isAvailable: true
        });

        console.log('Sample data added successfully!');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.connection.close();
    }
};

addSampleData();
