const mongoose= require("mongoose");
const userProgressSchema= new mongoose({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    },
    checedTopics:{
        type:mongoose.Schema.Types.Mixed,
        default:{}
    },
    companies:{
        type:mongoose.Schema.Types.Mixed,
        default:{
            tcsStatus:"",
            googleStatus:"",
            amazonStatus:""
        }
    }
},{timestamps:true});
model.exports=mongoose.model("UserProgress",userProgressSchema);