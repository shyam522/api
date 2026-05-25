const express = require('express')
const dotenv = require('dotenv')
dotenv.config({ path: './config/config.env' })
const app = express()
const cors= require('cors')
const connectDb = require('./config/db')
const morgan = require('morgan')
const studentrouter = require('./route/students')
const dns=require("dns")

dns.setServers(["1.1.1.1", "8.8.8.8"]);
connectDb()

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

app.use("/api/students", studentrouter)


app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})

