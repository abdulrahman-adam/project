

import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";



// Global variables
const currency = 'eur'
const DeliveryCharge = 10
// Stripe import
import Stripe from "Stripe";

// Razorpay import
import razorpay from "razorpay";

// On create instance Stripe || getway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// // On create instance Razorpay || getway initialize
const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})


// Placing orders using COD Method
const placeOrder = async (req, res) => {
    try {
        // On getting the informations
        const {userId, items, amount, address} = req.body;
        // On creating orderData
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        // Create new Order
        const newOrder = new orderModel(orderData);
        // Save the order to the database
        await newOrder.save();
        // On clear the cart data
        await userModel.findByIdAndUpdate(userId, {cartData:{}});
        // On generate a response
        res.json({success:true, message:"Order Placed"});

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message});
    }
}



// Placing orders using Stripe Method
const placeOrderStripe = async (req, res) => {
    try {
        // On getting the informations
        const {userId, items, amount, address} = req.body;
        const {origin} = req.headers;

          // On creating orderData
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now()
        }
          // Create new Order
        const newOrder = new orderModel(orderData);
        // Save the order to the database
        await newOrder.save();
        // On create line items to excute stripe payment
        const line_items = items.map((item) => ({
            price_data: {
                currency:currency,
                product_data: {
                    name:item.name
                },
                unit_amount: item.price * 100
            },   
            quantity: item.quantity    
        }))
        line_items.push({
            price_data: {
                currency:currency,
                product_data: {
                name:'Delivery Charges'
                },
                unit_amount: DeliveryCharge * 100
            },   
            quantity: 1 
        })
        // On create ne session
        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: 'payment',
        });
        res.json({success:true, session_url:session.url})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});
    }
}

// Verify Stripe Payment
const verifyStripe = async (req, res) => {
    const {orderId, success, userId} = req.body;
    try {
        if(success === "true") {
            await orderModel.findByIdAndUpdate(orderId, {payment:true});
            // On create cart data of user
            await userModel.findByIdAndUpdate(userId, {cartData: {}});
            // On generate the response
            res.json({success:true});
            // If the paymen failed
        } else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({success:false});
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});
    }
}

// Placing orders using Razorpay Method
const placeOrderRazorpay = async (req, res) => {
    try {
        // On sructor of order Details
        const {userId, items, amount, address} = req.body;
          // On creating orderData
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "Razorpay",
            payment: false,
            date: Date.now()
        }
          // Create new Order
        const newOrder = new orderModel(orderData);
        // Save the order to the database
        await newOrder.save();

        // On excute the payment of razorpay
        const options = {
            amount: amount * 100,
            currency: currency.toUpperCase(),
            receipt: newOrder._id.toString()
        }

        // On create new order of razorpay
        await razorpayInstance.orders.create(options, (error, order) => {
            // If we have any error
            if(error) {
                console.log(error);
                return res.json({success:false, message: error})
            }
            res.json({success:true, order});
        })

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
    }
}

// Verify Razorpayment
const verifyRazorpay = async (req,res) => {
    try {
        const { userId, razorpay_order_id } = req.body;
        // On find the odrder
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
        // console.log(orderInfo);
        // On verify the payment
        if(orderInfo.status === "paid") {
            await orderModel.findByIdAndUpdate(orderInfo.receipt, {payment:true});
            // On clear the user's cart data
            await userModel.findByIdAndUpdate(userId, {cartData:{}});
            // On generate the response
            res.json({success:true, message:"Payment successfully"})

            // If the order not paid
        } else {
            res.json({success:false, message:"Payment Failed"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false,message: error.message});
    }   
}

// All Orders data for Admin
 const allOrders = async (req, res) => {
    try {
        // Stock the orders in variable orders
        const orders = await orderModel.find({})
        // Gettind all orders data
        res.json({success:true, orders});
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});
    }
}

// user Order Data For frontend
 const userOrders = async (req, res) => {
    try {
        // getting the userId from the body
        const {userId} = req.body;
        // find all orders
        const orders = await orderModel.find({userId});
        // getting the orders in this orders array
        res.json({success:true, orders})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});
    }
}

// Update Order Status from Admin Panel 
const updateStatus = async (req, res) => {
    try {
        // Getting orderId and the status
        const {orderId, status} = req.body;
        // On find the order
        await orderModel.findByIdAndUpdate(orderId, {status});
        // On generate the respons
        res.json({success:true, message:"Status updated successfully"})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});
    }
}

export {verifyRazorpay,placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus, verifyStripe}