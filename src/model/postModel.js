const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    post: {
        required: true,
        type: String
    },
    imageUrl: {
        required: true,
        type: String
    }
});

const postModel = mongoose.model('post', postSchema);
module.exports = postModel;