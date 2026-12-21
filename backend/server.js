const express= require("express");
const cors= require("cors");
const app= express();
const dotenv = require("dotenv");
dotenv.config();
console.log("JWT Secret loaded:", !!process.env.JWT_SECRET);
const connectDB = require("./config/db");

const corsOptions={
    origin: [
  "http://localhost:3000",
  "https://prep-track-coral.vercel.app"
],
    methods:"GET, POST, PUT, DELETE, PATCH, HEAD ",
    credentials :true,
}
app.use(cors(corsOptions));
app.use(express.json());
const authRoutes=require("./routes/authRoutes")
app.use("/api/auth", authRoutes) //POST Request
app.get("/api/health",(req,res)=>{
    res.json({
        message:"Backend of Prep Tracker is working.........!"
    });
});
const progressRoutes= require("./routes/progressRoutes");
app.use("/api/progress", progressRoutes);
const PORT = process.env.PORT || 5000;
const problemRoutes=require("./routes/problemRoutes");
app.use("/api/problems",problemRoutes);
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
// const PORT=5000;
// app.listen(PORT,()=>{
//     console.log(`Server running on port ${PORT}`)
// });