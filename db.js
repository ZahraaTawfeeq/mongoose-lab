const mongoose = require('mongoose')
const env = require('dotenv').config()


async function connectDB() {
    try {
        await mongoose.connect(process.env.DATABASE_CONNECTION_STRING)
        console.log('Database Connected')

    } catch (err) {
        console.log('Connection Error: ', err)
    }
}

module.exports = connectDB