require('dotenv').config();
const mongoose = require('mongoose');

const DbConnection = async () => {
    try {
        mongoose.connect(process.env.MONGODB_URI)
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
    }
};

module.exports = DbConnection;