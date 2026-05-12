const express = require('express')
const router = express.Router()
const students = require('../module/Student')

//creat student 
router.post('/', async (req, res) => {
    try {
        const { name, email, number, collage } = req.body
        const newStudent = new students({ name, email, number, collage })

        //required req val 
        if (!name || !email || !number || !collage) {
            return res.status(400).json({ message: "all fields are required" })
        }
        //i will check user exist aur not        
        const existingStudent = await students.findone({ email })
        if (existingStudent) {
            return res.status(400).json({ message: "student all ready exist with this email" })
        }
        const savedstudent = await newStudent.save();
        res.status(201).json({ message: "student sucess", Student: savedstudent, status: "success", })
    }
    catch (error) {
        return res.status(500).json({ massage: error.message })
    }
})

//show student list 
router.get('/', async (req, res) => {
    try {
        const student = await students.find();
        res.status(200).json({ message: "student fatch successfully ", Student: student, status: "success", })

    } catch (error) {
        return res.status(500).json({ massage: error.message })
    }
})


//Get a studen tby id
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const studentid = await students.findById(id)
        if (!students) {
            return res.status(400).json({ message: "student not found" })
        }

        res.status(200).json({ message: "student fatch successfully ", Student: studentid, status: "success", })

    } catch (error) {
        return res.status(500).json({ massage: error.message })
    }
})


//update student 
router.put('/:id', async (req, res) => {
    try {
        const { name, email, number, collage, } = req.body
        if (!name || !email || !number || !collage) {
            return res.status(400).json({ message: "all fields are required" })
        }

        const updatedStudent = await students.findByIdAndUpdate(req.params.id, {
            name, email, number, collage
        })
        if (!updatedStudent) {
            return res.status(400).json({ message: "student not found" })

        }
        res.status(201).json({
            message: "student update successfully ", Student: updatedStudent, status: "success",
        })


    } catch (error) {
        return res.status(500).json({ massage: error.message })
    }

})


// delete by id
router.delete('/:id', async (req, res) => {
    try {

        const studentdelete = await students.findByIdAndDelete(req.params.id)
        if (!studentdelete) {
            return res.status(400).json({ message: "student not found" })
        }

        res.status(200).json({ message: "student fatch successfully ", Student: studentdelete, status: "success", })

    }


    catch (error) {
        return res.status(500).json({ massage: error.message })
    }

})



module.exports = router;



