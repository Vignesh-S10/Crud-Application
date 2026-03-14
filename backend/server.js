const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

require("dotenv").config();


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB Connected"))
.catch((err)=>console.log(err));


// READ
app.get("/students", async(req,res)=>{
  const students = await Student.find();
  res.json(students);
});


// CREATE
app.post("/students", async(req,res)=>{
  const student = new Student(req.body);
  const result = await student.save();
  res.json(result);
});


// UPDATE
app.put("/students/:id", async(req,res)=>{
  const result = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(result);
});


// DELETE
app.delete("/students/:id", async(req,res)=>{
  const result = await Student.findByIdAndDelete(req.params.id);
  res.json(result);
});


app.listen(5000,()=>{
  console.log("Server running on port 5000");
});