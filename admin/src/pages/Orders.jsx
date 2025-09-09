import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import assets from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    // If the token not available
    if (!token) {
      return null;
    }
    const response = await axios.post(
      backendUrl + "/api/order/list",
      {},
      { headers: { token } }
    );
    // console.log(response.data);
    if (response.data.success) {
      setOrders(response.data.orders.reverse());
    } else {
      toast.error(response.data.message);
    }
    try {
      // On calling the API
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      
      const response = await axios.post(backendUrl + '/api/order/status', {orderId, status:event.target.value}, {headers:{token}});
      if(response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(response.data.message);
    }
  }

  // Getting the function fetchAllOrders when the page has loaded
  useEffect(() => {
    // getting the function fetchAllOrders
    fetchAllOrders();
  }, [token]);

  return (
    <div>
      <h3 className="text-center">Order Page</h3>
      <div>
        {orders.map((order, index) => (
          <div key={index} className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700">
            <img src={assets.parcel_icon} alt="" className="w-12"/>

            <div>
              <div>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return (
                      <p key={index} className="py-0.5">
                        
                         Name: {item.name} <br />
                        Quantity: {item.quantity} <br />
                        <span>Size: {item.size}</span>
                      </p>
                    );
                  } else {
                    return (
                      <p key={index} className="py-0.5">
                        Name: {item.name} <br />
                        Quantity: {item.quantity} <br />
                        <span>Size: {item.size}</span>,
                      </p>
                    );
                  }
                })}
              </div>
              {/* Displaying users name */}
              <p className="mt-3 mb-2 font-medium">{order.address.firstName + " " + order.address.lastName}</p>

              {/* Display user's Address */}
              <div>
                <p>{order.address.street + ","}</p>
                <p>
                  {order.address.city +
                    " " +
                    order.address.zipcode +
                    " " +
                    order.address.state +
                    ", " +
                    order.address.country}
                </p>
              </div>
              {/* Displaying the user's phone number */}
              <p>{order.address.phone}</p>
            </div>

            {/*Display order details */}
            <div>
                <p className="text-sm sm:text-[15px]">Items : {order.items.length}</p>
                <p className="mt-3">Method: {order.paymentMethod}</p>
                <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <p className="text-sm sm:text-[15px]">Amount: {order.amount} {currency}</p>
            <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} className="p-2 font-semibold">
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
