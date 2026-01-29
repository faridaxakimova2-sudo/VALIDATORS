const express = require("express");
const  mongoose = require ("mongoose");
const  userRoutes = require("./routers/userRouter");
require("dotenv").config();

const app = express();
app.use(express.json());

app.use("/api/users",userRoutes);

mongoose.connect("mongodb://localhost:27017/User")
.then(()=>console.log("MongoDB ulandi"))
.catch(err=>console.log(err));

app.listen(5000,()=>console.log("Server 5000 - portda"));