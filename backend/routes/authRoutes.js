const express= require("express");
const router= express.Router()
const User=require("../models/user");
console.log("Imported User Model:", User);
router.post("/login", async (req, res) => {
      try {
        const {username, password}=req.body;
        const existingUser= await User.findOne({username,password});
        console.log("Database query result:", existingUser);
        if(existingUser){
          return res.status(400).json({
            message: "this username already loggedin"
          });
        }
        const newUser = new User({
          username,
          password
        });
        await newUser.save();
        res.status(201).json({
          message:"Login Successfull"
        });  
      } catch (error) {
        res.status(500).json({
          message:error.message
        });
      }
  // console.log(req.body);
  // res.json({ message: "Route working" });
});

module.exports = router;