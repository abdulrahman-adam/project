import { ShopContext } from '../context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import Title from './Title';
import ProductItem from './ProductItem';


const RelatedProducts = ({category, subCategory}) => {
    // Get all products from ShopContext
    const {products} = useContext(ShopContext);
    // The state of relatedProduct
    const [related, setRelated] = useState([]);


    useEffect(()=>{
        if(products.length > 0) {
            // Create copy of all products
            let productsCopy = products.slice();
            productsCopy = productsCopy.filter((item)=> category === item.category);
            productsCopy = productsCopy.filter((item)=> subCategory === item.subCategory);

            // console.log(productsCopy.slice(0,5))
            setRelated(productsCopy.slice(0,5))
        }
    }, [products])
  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
        <Title text1={'RELATED'} text2={'PRODUCTS'}/>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 place-items-center">
        {related.map((item, index)=>(
            <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts
