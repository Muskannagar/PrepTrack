const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const UserProgress = require("../models/UserProgress");
const router = express.Router();
router.get("/",authMiddleware, async (req, res) => {
  try {
    let existingProgress = await UserProgress.findOne({ userId:req.userId });
    if (!existingProgress) {
        existingProgress= await UserProgress.create({
          userId:req.userId,
          checkedTopics:{},
          companies:{
            tcsStatus:"",
            googleStatus:"",
            amazonStatus:""
          }
        })
      // return res.status(404).json({
      //   message: "Progress not found",
      // });
    }
    if(!existingProgress.checkedTopics){
      existingProgress.checkedTopics={};
      await existingProgress.save();
    }
    return res.status(200).json({
        message:"Progress fetched successfully",
        progress:existingProgress,
        // userId:existingProgress.userId
    });
    
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});
router.put("/",authMiddleware, async (req,res)=>{
  try {
    const {checkedTopics, companies}= req.body;
    const updateData={};
    if(checkedTopics!==undefined){
      updateData.checkedTopics=checkedTopics;
    }
    if(companies!==undefined){
      updateData.companies=companies;
    }
    if(Object.keys(updateData).length===0){
      return res.status(400).json({
        message:"No Progress data provided"
      });
    }
    const existingProgress=await UserProgress.findOneAndUpdate(
      {userId:req.userId},
      {
        $set:updateData
      },
      {
        new:true,
        upsert:true,
        setDefaultsOnInsert:true
      }
    );
    return res.status(200).json({
      message:"Progress saved successfully",
      progress: existingProgress
    });
    
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
    
  }
});
module.exports= router;