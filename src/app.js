require('dotenv').config();
const express = require('express');
const app = express();
const connectToDb = require('./db/db');
const multer = require('multer');
const uploadFile = require('./services/imageKit.service');
const postModel = require('./model/postModel');

app.use(express.json());
connectToDb();

const upload = multer({ storage: multer.memoryStorage() });

app.post('/uploadpost', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ success: false, message: 'Please upload an image.'});

        const result = await uploadFile(req.file.buffer);
        const post = await postModel.create({ post: req.body.post, imageUrl: result.url});

        return res.status(201).json({success: true,message: 'Successfully uploaded image and saved post.',data: post});
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Something went wrong.', error: error.message});
    }
});

app.get('/getpost', async (req, res) => {
    const data = await postModel.find();
    return res.status(200).json({ success: true, message: 'fetched successfully.', data });
});

module.exports = app;