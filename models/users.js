const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
        name: String, 
        email: String,
        age: Number,
},

    {
        versionKey: false,
        required: true,
        unique: true
}
);

module.exports = mongoose.model("auth", userSchema);