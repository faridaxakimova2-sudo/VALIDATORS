const User = require("../models/User");
const { createUserSchema, updateUserSchema} = require("../validators/userValidators");

//Create user
exports.createUser = async(req,res)=> {
    try{
    const{error} = createUserSchema.validate(req,body);
    if (error)return res.status(400).json({message:error.details[0].message});

    const user = await User.create(req,body);
    res.status(201).json(user);
    }catch (err){
        if (err.code === 11000){
            return res.status(409).json({message:"Bu email allaqachon mavjud"});
        }
        res.status(500).json({message:err.message});
    }
}
//Get all
exports.getUser = async(req,res)=>{
    const user = await User.find().sort({createdAt: -1});
    res.json(users);
};
// Get one
exports.getUser = async(req,res)=>{
    let user = await User.findById(req.params.id);
    if(!user ) return res.status(404).json({message:"User topilmadi"})
    res.json(users);
};

// Update
exports.updateUser = async(req,res)=> {
    try{
        const{error} = updateUserSchema.validate(req,body);
        if (error)return res.status(400).json({message:error.details[0].message}); 
        
        const updated = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
           {new: true, runValidators:true}// <---MUHIM
        );
        if (!updated )  return res.status(404).json({message:"User topilmadi"});
        res.json(updated);

    }catch(err){
        res.status(500).json({message:err.message});
    }
};
 //Delete
 exports.deleteUser = async(req,res)=> {
    let deleted = await User.findByIdAndDelete(req.params.id);
    if(! deleted ) return res.status(404).json({message:"User topilmadi"});
    res.json({message:"User o'chirildi" }); 
 }