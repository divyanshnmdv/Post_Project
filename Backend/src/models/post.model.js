const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    image: String,
    caption: String,

})

const postModel = mongoose.model("post",postSchema) //post - name of collection of db in witch post data will store

module.exports = postModel