const jwt = require("jsonwebtoken");
const authMiddleware=(req, res, next)=>{
    try {
        const authHeader=req.headers.authorization;
         if (!authHeader) {
            return res.status(401).json({
                message: "No authorization header provided"
            });
        }
        const token= authHeader.split(" ")[1];
        if(!token){
            return res.status(401).json({
                message:"Access denied or No token provided"
            });
        }
        const decoded= jwt.verify(token ,process.env.JWT_SECRET);
        req.userId= decoded.userId;
        next();
        
    } catch (error) {
        console.log("JWT ERROR:", error.message);
        return res.status(401).json({
            message:"Invalid or expired token"
        }
        );
    }
};
module.exports =authMiddleware;