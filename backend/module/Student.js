const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    name: {

        type: String,
        required: true
    },
    email: {

        type: String,
        required: true,
        unique: true,
    },
     number: {
        type: Number,
        required: true
    }, 
    collage: {

        type: String,
        required: true
    },

}, { timestamps: true }
)

const Student = mongoose.model("student", studentSchema)
module.exports = Student

