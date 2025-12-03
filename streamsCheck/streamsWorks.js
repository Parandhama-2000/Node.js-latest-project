const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const path = require('path');
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { PassThrough } = require('stream');


cloudinary.config({
    cloud_name:process.env.cloud_name,
    api_key:process.env.api_key,
    api_secret:process.env.api_secret,
})

const upload = multer({storage:multer.memoryStorage()})

router.post('/checkingStresm',upload.single('imagesUpload') ,async (req,res)=>{
    if(!req.file.buffer){
    return res.json({
        success:false,
        message:"Image is required"
    });
}
const streams = new PassThrough();
streams.end(req.file.buffer)

const result = await cloudinary.uploader.upload_stream({folder:'Dynamic folders'},(error,data)=>{
    if(error){
        return res.json({
            success:false,
            message:"Image upload failed",
            error:error
        });
    }else{
        return res.json({
            success:true,
            url:data.secure_url,
            public_id:data.public_id
        });

    }
});
streams.pipe(result)



})

module.exports = router;