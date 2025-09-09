import React, { useContext, useEffect, useState } from 'react'
import {ShopContext} from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
const BestSeller = () => {
    // get All the products from the ShopContext
    const {products} = useContext(ShopContext);
    const [bestseller, setBestseller] = useState([]);
    console.log("All products from context:", products);


    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestseller(bestProduct.slice(0,5));
    }, [products])

  return (
    <div className='my-10 home'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'BEST'} text2={'SELLER'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
        Découvrez nos modèles les plus appréciés, 
        adoptés par de nombreux clients. Des essentiels du
         quotidien aux pièces phares, découvrez les tenues les 
         plus vendues pour hommes, femmes et enfants, où confort 
        et mode intemporelle se marient à la perfection.
        </p>
      </div>

      {/*  Display the best product seller*/}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 '>
            {
                bestseller.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
                ))
            }
      </div>
    </div>
  )
}

export default BestSeller
