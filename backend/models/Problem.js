const mongoose=require("mongoose");
const problemSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    problemName:{
        type:String,
        required:true
    },
    topic:{
        type:String,
        required:true
    },
    difficulty:{
        type:String,
        enum:["Easy","Medium","Hard"],
        required:true
    },
    solved:{
        type:Boolean,
        default:false
    }

});
module.exports= mongoose.model("Problem",problemSchema)
