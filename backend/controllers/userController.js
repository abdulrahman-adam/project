import userModel from "../models/userModel.js"
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


//THE FUNCTION GENERATE THE TOKEN
const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET);
}


// Route for user Register
const registerUser = async (req, res) => {
    try {
        console.log(req.body);
        // get the data from request body
        const {name, email, password} = req.body;
        // checking user already exist or not
        const exists = await userModel.findOne({email});
        if(exists) {
            // Generate the response
            return res.json({success: false, message: "User already exists"});
        }

        // validating email format and strong password
        if(!validator.isEmail(email)) {
            return res.json({success: false, message: "Please enter a valid email"});
        }

        if(password.length < 8) {
            return res.json({success: false, message: "Please enter a strong password"});
        }

        // Hashing user password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        // Create the user
        const newUser = new userModel({
            name,
            email,
            password: hashPassword
        })
        // Save the user to database
        const user = await newUser.save();
        // generate the token
        const token = createToken(user._id);
        // Set the token as response
        res.json({success: true, token});
    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message});
    }
}


// Route for user Login
const loginUser = async (req, res) => {
    try {
        // get the data email and password from request body
        const {email, password} = req.body;
        // checking if the user not availabel by this email
        const user = await userModel.findOne({email});
        if(!user) {
            // generate one response
           return res.json({success: false, message: "User dosen't exists"});
        }

        // On matching the password
        const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch) {
            // generate the token
            const token = createToken(user._id);
            // Genrate one response
            res.json({success: true, token});
        } else {
            // Is the password not matching
           return res.json({success: false, message: "Invalid credentials"});

        }
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message});
    }
}




// // Route for Admin Login
// const adminLogin = async (req, res) => {
//     try {
//         // User's email id and user's password
//         const {email, password} = req.body;
//         //Checking is is the email and password has role admin
//         if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
//             // Create the token
//             const token = jwt.sign(email+password, process.env.JWT_SECRET);
//             // Send the token to admin User
//             res.json({success: true, token});
//         } else {
//             // Is the email and password not matching to user admin
//             res.json({success: false, message: "Invalid Credentials"});
//         }
//     } catch (error) {
//         console.log(error);
//         res.json({success: false, message: error.message});
//     }
// }

// Route for admin login
const adminLogin = async (req, res) => {
    try {
        // Getting user Email and Password
        const {email, password} = req.body;
        // On checking is the email and the password have admin role
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            // Create the token
            const token = jwt.sign(email+password,process.env.JWT_SECRET);
            // Send the token to ADMIN USER
            res.json({success:true, token});
            // Is the EMAIL AND PASSWORD not have role ADMIN
        } else {
            res.json({success:false, message:"Invalid Credentials"});
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message:message.error});
    }
}
export {loginUser, registerUser, adminLogin}
