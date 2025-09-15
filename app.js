// HTTP Methods: GET, POST, DELETE, PUT

require("dotenv").config()

const express = require('express')
const mongoose = require('mongoose')
const fileUpload = require('express-fileupload')

const requestTime = require("./middlewares/request-time")

const cookieParser = require('cookie-parser')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(requestTime)
app.use(express.json())
app.use(cookieParser({}))
app.use(express.static('static'))
app.use(fileUpload({}))

// Routes: 
const postRoute = require('./routes/post.route')
const authRoute = require('./routes/auth.route')

app.use('/api/post', postRoute)
app.use('/api/auth', authRoute)

const errorMiddleware = require("./middlewares/error.middleware")

app.use(errorMiddleware)

// app.get("/", async (req, res) => {
//     try {
//         const allPosts = await postModel.find()
//         res.status(200).json(allPosts)
//     } catch (error) {
//         res.status(500).json(error)
//     }


//     // res.status(200).send("Hello World!")

//     // req = request - so'rov;
//     // res = response - javob;
// })

// app.post("/", async (req, res) => {
//     try {
//         const { title, body } = req.body
//         const newPost = await postModel.create({ title, body })
//         res.status(201).json(newPost)
//     } catch (error) {
//         res.status(500).json(error)
//     }
// })

// app.delete("/:id", (req, res) => {
//     const { id } = req.params
//     res.send(id)
// })

// app.put("/:id", (req, res) => {
//     const { id } = req.params
//     const body = req.body
//     res.json({ id, body })
// })


// app.get("/post", (req, res) => {
//     res.send("Hello Post")
// })

// app.get("/json", (req, res) => {    // ko'proq ma'lumot yuborganimizda "json" formatda yuborganimiz yaxshi!;
//     res.json({ message: "Send json format!" })
// })

const PORT = process.env.PORT || 8080

const bootstrap = async () => {
    try {
        await mongoose.connect(process.env.DB_URL).then(() => console.log("Connected DB"))
        app.listen(PORT, () => console.log(`Listening on - http://localhost:${PORT}`))
    } catch (error) {
        console.log(`Error connecting with DB: ${error}`);

    }
}

bootstrap()


// domain - port - endpoint
// http://localhost:8080/api/...


