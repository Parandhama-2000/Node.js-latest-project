const multer = require('multer');
const cloudinary = require('cloudinary').v2
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const path = require('path');
const express = require('express')
const router = express.Router();
const mongoose = require('mongoose');
const { type } = require('os');


let images = new mongoose.Schema({
    imageUrl:{type:String,required:true},
    createdAt:{type:Date,default:Date.now},
    pubLick_Id:{type:String,required:true}
})

let imagsModel = mongoose.model('imagesUrls',images)

cloudinary.config({
    cloud_name:process.env.cloud_name,
    api_key:process.env.api_key,
    api_secret:process.env.api_secret,
});

const CloudiStorage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params : {
        folder:'Dynamic folders',
        allowedFormats:["jpg", "png", "jpeg"]

    }
})
const upload = multer({storage:CloudiStorage ,fileFilter(req, file, cb) {
        if (!file.mimetype.startsWith("image/")) {
            return cb(new Error("Only images are allowed"));
        }
        cb(null, true);
    
}
});
router.post('/images',upload.single('imagesUpload'),(req,res)=>{
        if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Image is required"
        });
    }
    return res.json({
     file:req.file,
    url: req.file.path,          // Public URL to view/download image
    public_id: req.file.public_id,  // Unique Cloudinary ID
    format: req.file.format,     // jpg / png / jpeg
    size: req.file.bytes,        // File size in bytes
    filename: req.file.filename  // Cloudinary file name
});

})

module.exports = router;


