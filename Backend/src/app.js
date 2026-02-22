const express = require("express")
const mongoose = require("mongoose");
const multer = require("multer")
const uploadFile = require("./services/storage.services")
const postModel = require("./models/post.model")
const cors =require("cors")

const app = express()
app.use(cors())
app.use(express.json()) //middle were to read data of body - for raw data format
const upload = multer({storage:multer.memoryStorage()}) // middlewere use to read files


app.post('/create-post',upload.single("image"/*name of key - file*/) ,async (req, res)=>{

 const result = await uploadFile(req.file.buffer)
 const post = await postModel.create({
    image: result.url,
    caption: req.body.caption
 })
    return res.status(201).json({
        message:"Post created sucessfully",
        post
    })
})

app.get("/create-post",async (req,res)=>{

    const post = await postModel.find()

    return res.status(200).json({
        message:"Post Fetch Successfully",
        post
    })
})

module.exports = app