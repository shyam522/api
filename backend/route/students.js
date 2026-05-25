const express = require('express')
const router = express.Router()
const students = require('../module/Student')

// create student
router.post('/', async (req, res) => {
    try {
        const { name, email, number, collage, age, studentClass, address } = req.body

        if (!name || !email || !number || !collage) {
            return res.status(400).json({ message: "all fields are required" })
        }

        const existingStudent = await students.findOne({ email })
        if (existingStudent) {
            return res.status(400).json({ message: "student already exist with this email" })
        }

        const newStudent = new students({ name, email, number, collage, age, studentClass, address })
        const savedstudent = await newStudent.save()
        res.status(201).json({ message: "student success", Student: savedstudent, status: "success" })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

// get all students
router.get('/', async (req, res) => {
    try {
        const student = await students.find()
        res.status(200).json({ message: "student fetched successfully", Student: student, status: "success" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

// get student by id
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const studentid = await students.findById(id)
        if (!studentid) {
            return res.status(404).json({ message: "student not found" })
        }
        res.status(200).json({ message: "student fetched successfully", Student: studentid, status: "success" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

// update student
router.put('/:id', async (req, res) => {
    try {
        const { name, email, number, collage, age, studentClass, address } = req.body
        if (!name || !email || !number || !collage) {
            return res.status(400).json({ message: "all fields are required" })
        }

        const updatedStudent = await students.findByIdAndUpdate(
            req.params.id,
            { name, email, number, collage, age, studentClass, address },
            { new: true }
        )
        if (!updatedStudent) {
            return res.status(404).json({ message: "student not found" })
        }
        res.status(200).json({ message: "student updated successfully", Student: updatedStudent, status: "success" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

// delete student by id
router.delete('/:id', async (req, res) => {
    try {
        const studentdelete = await students.findByIdAndDelete(req.params.id)
        if (!studentdelete) {
            return res.status(404).json({ message: "student not found" })
        }
        res.status(200).json({ message: "student deleted successfully", Student: studentdelete, status: "success" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

module.exports = router
