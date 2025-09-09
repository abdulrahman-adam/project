
import { createContext, useEffect, useState } from "react";

import { toast } from "react-toastify";
import {useNavigate} from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();


const ShopContextProvider = (props) => {
    const currency = "€";
    const delivery_fee = 10;
    // The URL const
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    // The instance of useNavigate
    const navigate = useNavigate()
    // The state of search bar
    const [search, setSearch] = useState('');
    // The state of show and display the search bar
    const [showSearch, setShowSearch] = useState(false)
    // The state of cartItelms
    const [cartItems, setCartItems] = useState({})
    // The state of fetching the products from API
    const [products, setProducts] = useState([]);
    // The state variable for authentication
    const [token, setToken] = useState('')

    // THE FUNCTION ADD_TO_CART
    const addToCart = async (itemId, size) => {
        // if the size not selected
        if(!size) {
            toast.error("Veuillez sélectionner la taille du produit");
            return;
        }
        // Create copy of cartItems
        let cartData = structuredClone(cartItems);
        // If the cartData has any property availabel by this itemId
        if(cartData[itemId]) {
            if(cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

        // Checking is the user login or not // after login upadate the cart data
         if(token) {
            try {
                // Calling the API
                await axios.post(backendUrl + "/api/cart/add", {itemId, size}, {headers: {token}})

            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    }


    // The function getting Cart count
    const getCartCount = () => {
        let totalCount = 0;
        for(const items in cartItems) {
            for(const item in cartItems[items]) {
                try {
                    if(cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];   
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalCount;
    }

    // The function modify cart items
    const updateQuantity = async(itemId, size, quantity) => {
        // Create the copy of cartItems
        let cartData = structuredClone(cartItems);
        cartData[itemId][size] = quantity;
        setCartItems(cartData);

        // Calling the API with authentication
        if(token) {
            try {
                await axios.post(backendUrl + "/api/cart/update", {itemId, size, quantity}, {headers: {token}})

            } catch (error) {
                console.log(error)
                toast.error(error.message);
            }
        }
    }

    // The function getting total Cart Amount
    const getCartAmount = () => {
        let totalAmount = 0;
        for(const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            for(const item in cartItems[items]) {
                try {
                    if(cartItems[items][item]) {
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }


    // The function fetching the data from API
    const getProductsData = async () => {
        try {
            // Calling the API
            const response = await axios.get(backendUrl + "/api/product/list");
            // Store the product
            if(response.data.success) {
                setProducts(response.data.products);
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message);
        }
    }

    // resolve the problem of reload of the page clearing cart data
    const getUserCart = async (token) => {
        try {
            // Calling the API
            const response = await axios.post(backendUrl + "/api/cart/get", {}, {headers: {token}})
            if(response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getProductsData()
    }, [])


    // resolving the problem of reload the page // case of remove the token
    useEffect(() => {
        if(!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'));
            getUserCart(localStorage.getItem('token'));
        }
    }, [])

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch,
        cartItems, addToCart, getCartCount,
        updateQuantity, getCartAmount, navigate,
        backendUrl, token, setToken, setCartItems,
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
