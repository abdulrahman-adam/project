
import userModel from "../models/userModel.js"

// Add product to user cart
const addToCart = async (req,res) => {
    try {
        // On getting the user ID and Item ID
        const { userId, itemId, size } = req.body;
        // Modify Cart data
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        if(cartData[itemId]) {
            if(cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1
            }

        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1
        }
        
        // add the cart to user
        await userModel.findByIdAndUpdate(userId, {cartData});
        // On generate one response
        res.json({success: true, message:"Added To Cart"});
    } catch (error) {
        console.log(error)
        res.json({success:false, message: error.message});
    }
}

// Update user cart
const updateCart = async (req,res) => {
    try {
        // Getting the informations
        const {userId, itemId, size, quantity} = req.body;

        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;
        // update the cartDate
        cartData[itemId][size] = quantity;
        // Save update cart to databes
        await userModel.findByIdAndUpdate(userId, {cartData});
        res.json({success:true, message: "Cart Updated"});
    } catch (error) {
        console.log(error)
        res.json({success:false, message: error.message});
    }
}

// Get user cart data
const getUserCart = async (req,res) => {
    try {
        const { userId } = req.body;
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        res.json({success:true, cartData})

    } catch (error) {
        console.log(error)
        res.json({success:false, message: error.message});
    }
}

export {addToCart, updateCart, getUserCart}