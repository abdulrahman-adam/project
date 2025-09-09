import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import {Link} from "react-router-dom"

const ProductItem = ({id,image,name,price}) => {
    const {currency} = useContext(ShopContext);

    // ✅ Safe check for image
  const productImage =
    Array.isArray(image) && image.length > 0 ? image[0] : "/fallback.png";
  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
      <div className='overflow-hidden'>
        <img src={productImage} alt="" className='hover:scale-110 transition ease-in-out'/>
      </div>
      <p className='pt-3 pb-1 text-sm'>{name}</p>
      <p className=' text-sm font-medium'>{price} {currency}</p>
    </Link>
  )
}

export default ProductItem
