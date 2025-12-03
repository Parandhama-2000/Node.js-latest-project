const mongose = require('mongoose');
const joi = require('joi');
const express = require('express');

const router = express.Router();


const validations = joi.object({
    name:joi.string().required(),
    age:joi.number().required(),
    email:joi.string().email().required()

})
// Define a schema for a collection

const userSchema = new mongose.Schema({
    name:{type:String,required:true},
    age:{type:Number,required:true},
    email:{type:String,required:true,unique:true}
})

const modelsUsers = mongose.model('UsersList',userSchema)
router.get('/getUser',async (req,res)=>{
        if(req.method != 'GET'){
        return res.json({
            message:'Method not allowed'
        })
    }
    // const usersDetails = await modelsUsers.find({age:{ $gt:28}});
    // const usersDetails = await modelsUsers.find({age:{ $lt:28}});
    const usersDetails = await modelsUsers.find({});
    res.status(200).json({
        message:'User Details',
        data:usersDetails,
        status:true
    })
})


router.post('/userCreate',async (req,res)=>{
   
    if(req.method != 'POST'){
        return res.json({
            message:'Method not allowed'
        })
    }
    let error = validations.validate(req.body)

console.log(error.error + ' Calling')
    if(error.error){
return res.status(400).json({
    message:error.error.details[0].message
})
    }


    let newUser = new modelsUsers({
        name:req.body.name,
        age:req.body.age,
        email:req.body.email
    })

    await newUser.save();
  return  res.status(201).json({
        message:'User Created successfully',
        status:true,
        data:newUser
    })
})


router.put('/updateUser/:userId',async (req,res)=>{
    try{
    let userId = req.params.userId
    if(!userId){
        return res.json({
            message:'User id should be'
        })
    }

        let error = validations.validate(req.body)

console.log(error.error + ' Calling')
    if(error.error){
return res.status(400).json({
    message:error.error.details[0].message
})
    }
console.log(userId)
    // Validate ObjectId
    if (!mongose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID format" });
    }
    const userdetails = await modelsUsers.findById(userId);
    // console.log(userdetails)
    if(!userdetails){
        return res.json({
            message:'User not found'
        })

    }

    const result = await modelsUsers.findByIdAndUpdate(userId,req.body,{new:true})
// console.log(result)
    res.status(200).json({
        message:'User details',
        data:result
    })
}catch(e){
    res.status(500).json({
        message:'Something went wrong',
        error:e.message
    })
}
})

router.delete('/deleteUser/:userId',async (req,res)=>{
    try {
         let userId = req.params.userId;
             if(!userId){
        return res.json({
            message:'User id should be'
        })
    }
         let user = await modelsUsers.findById(userId)
console.log(user)
    if(!user){
        return res.json({
            message:'User not found'
        })
    }
    const result = await modelsUsers.findByIdAndDelete(userId);

    return res.status(200).json({
        message:'User deleted successfully',
        data:result
    })
    } catch (error) {
        console.log(error)
    }
    
})


module.exports = router;