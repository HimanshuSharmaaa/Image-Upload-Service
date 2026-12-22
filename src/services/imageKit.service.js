const { ImageKit } = require('@imagekit/nodejs');
const config = require('../config/config');

const imageKit = new ImageKit({
    privateKey: config.imageKitPrivateKey
});

async function uploadFile(buffer) {
    const result = await imageKit.files.upload({
        file: buffer.toString("base64"),
        fileName: 'image.jpg'
    });

    return result;
};

module.exports = uploadFile;