if(!process.env.IMAGEKIT_PRIVATE_KEY) console.log('Error occurs while fetching the imagekit private key from the environment variables files');
if(!process.env.MONGODB_CONNECTING_STRING) console.log('Error occurs while fetching the MONGODB CONNECTING STRING from the environment variables files');


const config = {
    imageKitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    mongoDBConnectingString : process.env.MONGODB_CONNECTING_STRING,
}

module.exports = config;