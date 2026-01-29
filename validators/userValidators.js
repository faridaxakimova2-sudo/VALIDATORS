const Joi = require("joi");

exports.createUserSchema = Joi.object({
    firstName:Joi.string().min(2).max(50).required(),
    lastName:Joi.string().min(2).max(50).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required(),
    age:Joi.number().min(16).max(100),
    roli:Joi.string().valid("student","teacher","admin"),
});

//fronted---JOI validation--->Backent---MongoDB validation--->DataBase
//fronted<--- Backent<---DataBase

exports.updateUserSchema = Joi.object({
    firstName:Joi.string().min(2),
    lastName:Joi.string().min(2),
    email:Joi.string().email(),
    password:Joi.string().min(6),
    age:Joi.number().min(16).max(100),
    roli:Joi.string().valid("student","teacher","admin"),
});


