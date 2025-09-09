
import jwt from "jsonwebtoken";


// Authenticae the user to add product to cart

const authUser = async (req,res, next) => {
    // Get user's token from the headers
    const {token} = req.headers;
    if(!token) {
        return res.json({success:false, message:"Not Authorized Login again"});
    }
    // Is the token available
    try {
        // Decode the token
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        // Getting the user's ID
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({ success:false, message: error.message });

    }
    
}

export default authUser