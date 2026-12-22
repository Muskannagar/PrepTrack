const express =require("express");
const Problem=require("../models/Problem");
const authMiddleware=require("../middleware/authMiddleware");
const routes=express.Router();
routes.post("/",authMiddleware, async(req,res)=>{
    try {
        const {problemName ,topic, difficulty}=req.body;
        const newProblem= new Problem({
            userId:req.userId,
            problemName,
            topic,
            difficulty
        });
        
        await newProblem.save();
        return res.status(201).json({
            message:"problem added successfully",
            problem:newProblem
        })
    } catch (error) {
        return res.status(400).json({
            message:error.message
        });
    }
});
routes.get("/",authMiddleware,async (req,res)=>{
    try {
        const existingProblem=await Problem.find({userId:req.userId})
        return res.status(200).json({
            message:"Problems fetched successfully",
            Problem:existingProblem
        })
    } catch (error) {
        return res.status(400).json({
            message:error.message
        });
    }
});
module.exports=routes;