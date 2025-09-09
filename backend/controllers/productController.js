import {v2 as cloudinary} from "cloudinary";
import productModel from "../models/productModel.js";
// fuction for add product
const addProduct = async(req, res) => {
    try {
        // get the product details from request body
        const {name, description, price, category, subCategory, sizes, bestseller} = req.body;
        // Get the product images from request body
        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        // Store the images to cloudinary
        const images = [image1, image2, image3, image4].filter((item)=> item !== undefined);
        // Store the images to cloudinary via the url
        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, {resource_type:'image'})
                // Getting the Url images forom cloudinary
                return result.secure_url;
            })
        )
        // Create the product data
        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            // convert the sizes from string to array
            sizes: JSON.parse(sizes),
            image: imagesUrl,
            date: Date.now(),
        }

        // console.log(productData)
        const product = new productModel(productData);
        // Save the product data to database
        await product.save();
        res.json({success: true, message: "The product has been added successfully"});
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message});
    }
}

// fuction for list product
const listProducts = async(req, res) => {
    try {
        // Store the product data
        const products  = await productModel.find({});
        res.json({success: true, products})
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

// fuction for removing product
const removeProduct = async(req, res) => {
 try {
    // remove the product from database by id
    await productModel.findByIdAndDelete(req.body.id);
    // Create response
    res.json({success: true, message: "The product has been deleted"})

 } catch (error) {
    console.log(error);
    res.json({success: false, message: error.message});
 }
}

// fuction for single product info
const singleProduct = async(req, res) => {
    try {
        // Get the product id
        const {productId} = req.body;
        // Find the product by Id
        const product = await productModel.findById(productId);
        res.json({success: true, product});
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message});
    }
}

export {addProduct, listProducts, removeProduct, singleProduct}