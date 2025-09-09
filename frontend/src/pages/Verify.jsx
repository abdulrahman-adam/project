import { ShopContext } from '../context/ShopContext';
import { useContext, useEffect } from 'react';
import {useSearchParams} from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Verify = () => {

    const {navigate, token, setCartItems, backendUrl} = useContext(ShopContext)
    // Getting the params from the Url
    const [searchParams, setSearchParams] = useSearchParams();
    // On extract the success id and params id
    const success = searchParams.get('success');
    const orderId = searchParams.get('orderId');

    const verifyPayment = async () => {
        try {
            if(!token) {
                return null;
            }
            const response = await axios.post(backendUrl + '/api/order/verifyStripe', {success,orderId}, {headers:{token}});
            if(response.data.success) {
                // On clear the cate Data
                setCartItems({});
                navigate('/orders')
                // If the payment failed
            } else {
                // Send the user to home page
                navigate('/cart');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }

    }

    useEffect(() => {
        verifyPayment();
    }, [token])
   return (
    <div>
      
    </div>
  )
}

export default Verify
