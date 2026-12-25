const express =require("express");
const Problem=require("../models/Problem");
const authMiddleware=require("../middleware/authMiddleware");
// const { Types } = require("mongoose");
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
            problems:newProblem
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
            problems:existingProblem
        })
    } catch (error) {
        return res.status(400).json({
            message:error.message
        });
    }
});
routes.put("/:id", authMiddleware, async(req,res)=>{
    try {
        const {solved}= req.body;
        const existingProblem = await Problem.findOneAndUpdate(
            {
                _id:req.params.id,
            userId:req.userId},
            {
                $set:{
                    solved:solved

                }
            },
            {
                new:true
            }
        );
        if(!existingProblem){
            return res.status(404).json({
                message:"problem doesnt exist or doesnt belong to user"
            })
        }
        return res.status(200).json({
            message:"update succesfull",
            problems:existingProblem

        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        });
    }
});
routes.delete("/:id", authMiddleware, async(req,res)=>{
    try {
        
        const deleteProblem= await Problem.findOneAndDelete(
            {
                _id:req.params.id,
                userId:req.userId
            }

        );
        if(!deleteProblem){
            return res.status(404).json({
                message:"problem doesnt exist or doesnt belong to user"
            });
        }
        if(deleteProblem){
            return res.status(200).json({
                message:"Problem deleted Successfully",
                problems:deleteProblem
            })
        }
    } catch (error) {
        return res.status(400).json({
            message:error.message
        })
    }
});
module.exports=routes;