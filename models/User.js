const mongoose = require("mongoose")

const userSxema = new mongoose.Schema({
    firstName:{
        type:String,
        required:[true,"Ism majburiy"],
        minglength:[3,"Ism 3 harfdan kam bo'lmasin"],
        maxlength:[50,"Ism 50ta harfdan ko'p bo'lmasin"],
    },
    lastName:{
        type:String,
        required:[true,"Familya majburiy"],
        minglength:[3,"Familya 3 harfdan kam bo'lmasin"],
        maxlength:[50,"Familya 50ta harfdan ko'p bo'lmasin"],

    },
    email:{
        type:String,
        required:[true,"Email majburiy"],
        unique: true,
        match:[/^\S+@\S+\.\S+$/,"Email formati noto'g'ri"]   
    },
    password:{
        type:String,
        required:[true,"Parol majburiy"],
        minglength:[6,"Parol kamida 6ta belgidan iborat bo'lsin"],   
    },
    age:{
        type:Number,
        min:[16,"Yosh 16dan kichik bo'lmasin"],
        max:[100,"Yosh 100dan katta bo'lmasin"],
        
    },
   role:{
    type:String,
    enum:["student","teacher","admin"],
    default:"student"
   },
   createdAt:{
    type:Date,
    default:Date.now,
    immutable:true
   }

});
module.exports = mongoose.model("User",userSchema);