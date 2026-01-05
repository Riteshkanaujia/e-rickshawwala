const mongoose = require('mongoose');

function connectDB() {
    mongoose
        .connect(process.env.DB_CONNECT)
        .then(() => {
            console.log('Connected to Database');
        })
        .catch((err) => {
            console.log(err);
        });
}

module.exports = connectDB;
