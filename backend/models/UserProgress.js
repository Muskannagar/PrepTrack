const mongoose= require("mongoose");
const userProgressSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    },
    checkedTopics:{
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
},{
    timestamps:true,
    minimize:false
});
module.exports=mongoose.model("UserProgress",userProgressSchema);