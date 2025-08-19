 import express from "express";

 const app=express()

 const PORT=5000;

 app.get("/", (req,res)=>{
    res.send("welcome to express 🚀")
 });
 app.get("/get", (req,res)=>{
    res.send({ message: "This is a GET route example" });
 });
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
});