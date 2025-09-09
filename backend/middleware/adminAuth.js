import jwt from "jsonwebtoken";

// const adminAuth = async (req, res, next) => {

//     try {
//         // Get the token from user's request headers
//         const {token} = req.headers;
//         // Checking is the token available
//         if(!token) {
//             return res.json({success: false, message: "Not Authorized Login Again"});
//         }
//         // Decode the token
//         const token_decode = jwt.verify(token, process.env.JWT_SECRET);
//         if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//             return res.json({success: false, message: "Not Authorized Login Again"});
//         }
//         next();
//     } catch (error) {
//         console.log(error)
//         return res.json({success: false, message: error.message});
//     }
// }

const adminAuth = async (req, res,next) => {
    try {
        // Getting the token from user request headers
        const {token} = req.headers;
        //On cheacking Is the token available
        if(!token) {
            return res.json({success:false, message:"Not Authorized Login Again"});
        }
        // decode the token
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.json({success:false, message:"Not Authorized Login Again"});

        }
        next();
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
    }
}

export default adminAuth;