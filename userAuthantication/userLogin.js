const bycrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const joi = require('joi');
const express = require('express');
const router = express.Router();

const LoginShame = new mongoose.Schema({
    userName:{type:String,required:true},
    password:{type:String,required:true}
})

let joiValidation = joi.object({
    userName:joi.string().required(),
    password:joi.string().required()
})

const LoginSchema = mongoose.model('loginHistory',LoginShame);


router.post('/usersRigister',async (req,res)=>{
    let error = joiValidation.validate(req.body);
    if(error.error){
return res.json({message:error.error.details[0].message})
    }

    let userName = await LoginSchema.findOne({userName:req.body.userName});
    // if(userName){
    //     return res.json({message:'User already exists'})
    // }

    let password = req.body.password;

    let hasPassword = await bycrypt.compare(password,userName.password);
    console.log(hasPassword)
    if(hasPassword){
        return res.json({message:'User already exists at hre'})
    }
let salt = 10
    let hassingNewpassword = await bycrypt.hash(password ,10);
    let newUser = new LoginSchema({
        userName:req.body.userName,
        password:hassingNewpassword
    })

    await newUser.save();
   return res.status(201).json({
        message:'User registered successfully',
        status:true,
        data:newUser
    })

})


router.post('/generateToken',async (req,res)=>{
let error = joiValidation.validate(req.body);
    if(error.error){
    return res.json({message:error.error.details[0].message})
    }
    let {userName,password} = req.body;
    let userdetails = await LoginSchema.findOne({userName});
    let userId = userdetails._id
    if(!userdetails){
        return res.json({message:'Invalid userName or password'})
    }
console.log(process.env.MysecretKey)
    let jsonToken = jwt.sign({userName,userId},process.env.MysecretKey,{expiresIn:'1h'});
    return res.status(200).json({
        message:'Token generated successfully',
        status:true,
        token:jsonToken
    })

})

const middileware = (req,res,next)=>{
    try {
        

  let header = req.headers['authorization'];
//   console.log(header  + 'here')
  if(!header){
    return res.status(401).json({message:'Unauthorized access  + 1st'})
  }
    let Bearer = header.split(" ")[1];
    console.log(Bearer)
   let token = jwt.verify(Bearer,process.env.MysecretKey);
   console.log(token)
   if(!token){
    return res.status(401).json({message:'Unauthorized access'})
   }
    next();
        } catch (error) {
        return res.status(401).json({message:'Unauthorized access'})
    }
}

router.post('/tokenVerifictaion',middileware, (req,res)=>{
    let error = joiValidation.validate(req.body);
    if(error.error){
    return res.json({message:error.error.details[0].message})
    }
    
    return res.status(200).json({
        message:'Token verified successfully',
        status:true
    })
  
    
})

module.exports = router;