const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const UserProgress = require("../models/UserProgress");
const router = express.Router();
router.get("/",authMiddleware, async (req, res) => {
  try {
    const existingProgress = await UserProgress.findOne({ userId:req.userId });
    if (!existingProgress) {
      return res.status(404).json({
        message: "Progress not found",
      });
    }
    return res.status(200).json({
        message:"Progress fetched successfully",
        progress:existingProgress,
        userId:existingProgress.userId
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
    const existingProgress=await UserProgress.findOneAndUpdate(
      {userId:req.userId},
      {
        $set:{
          checkedTopics:checkedTopics,
          companies:companies
        }
      },
      {
        new:true,
        upsert:true
      }
    );
    return res.status(200).json({
      message:"Progress saved successfully",

    });
    
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
    
  }
});
module.exports= router;