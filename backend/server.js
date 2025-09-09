//Create Basic server
import express from "express";
import cors from "cors";
import 'dotenv/config';
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

// App config
const app = express();
const port = process.env.PORT || 4000

//Connection to database
connectDB();


// the cloudinary function
connectCloudinary();

// Middlewares
app.use(express.json()); // For JSON bodies
app.use(express.urlencoded({ extended: true })); // For form submissions
app.use(cors());

// API ENDPINTS
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get('/', (req, res) => {
    res.send('API WORKING');
})

// Start express server
app.listen(port, ()=> console.log('Server Started on PORT: '+ port))

//npm instaal cors dotenv express jsonwebtoken mongoose multer nodemon razorpay stripe validator cloudinary bcrypt

// npm run server


// https://cloud.mongodb.com/v2/68bd2eabec2d3c429633078f#/metrics/replicaSet/68bd2ed5c9eef8779e91ebd8/explorer/habeeb/orders/find