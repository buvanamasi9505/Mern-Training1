const jwt=require('jsonwebtoken');
exports.protect=(req,res,next)=>{
    // get authorization header
    const authHeader=req.headers.authorization;
    // check for authorization header
    if(!authHeader||!authHeader.startsWith('Bearer ')){
        return res.status(401).json({message:'Unauthorized'});  
    }
    try{
        // extract token
        const token=authHeader.split(' ')[1];
        // verify token
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        // attach user info to request object
        req.user=decoded;
        // proceed to next middleware or route handler
        next();
    } 
    catch(error){
        return res.status(401).json({message:'Invalid token'});
    }  
}
