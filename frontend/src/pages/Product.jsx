import RelatedProducts from '../components/RelatedProducts';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'



const Product = () => {
  const { productId } = useParams();
  const {products, currency, addToCart} = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = async () => {
    products.map((item)=> {
      if(item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        // console.log(item);
        return null;
      }
    })
  }
  
  useEffect(()=> {
    fetchProductData();
  },[productId])
  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 home'>
      {/* Product title  */}
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center text-green-600">
  Voir le produit en détail
</h2>

      {/* --------Produc Data--------- */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/*-------Product Images---------*/}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          {/* Product Image */}
            <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
                {
                  productData.image.map((item, index) =>(
                    <img onClick={()=>setImage(item)} src={item} key={index} alt="" className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' />
                  ))
                }
            </div>
            <div className='w-full sm:w-[80%]'>
              <img src={image} alt="" className='w-full h-auto'/>
            </div>
        </div>

        {/* ---------Product Information ----------*/}
        <div className="flex-1 px-4 sm:px-6">
  {/* Product Title */}
  <h1 className="font-semibold text-xl sm:text-2xl mt-2">{productData.name}</h1>

  {/* Rating */}
  <div className="flex items-center gap-1 mt-2">
    {[...Array(4)].map((_, i) => (
      <img key={i} src={assets.star_icon} alt="star" className="w-4 h-4" />
    ))}
    <img src={assets.star_dull_icon} alt="star" className="w-4 h-4" />
    <p className="pl-2 text-sm text-gray-600">(5)</p>
  </div>

  {/* Price */}
  <p className="mt-4 text-2xl sm:text-3xl font-semibold text-green-600">
    Prix: {productData.price} <b>{currency}</b>
  </p>

  {/* Description */}
  <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed md:w-4/5">
    {productData.description}
  </p>

  {/* Size Selection */}
  <div className="flex flex-col gap-3 my-6">
    <p className="font-medium">Sélectionner la Taille :</p>
    <div className="flex flex-wrap gap-2">
      {productData.sizes.map((item, index) => (
        <button
          onClick={() => setSize(item)}
          key={index}
          className={`border rounded-lg py-2 px-4 text-sm sm:text-base transition ${
            item === size
              ? "border-orange-500 bg-orange-50"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  </div>

  {/* Add to Cart Button */}
  <button
    onClick={() => addToCart(productData._id, size)}
    className="bg-black text-white w-full sm:w-auto px-8 py-3 text-sm rounded-xl shadow-md hover:bg-gray-800 active:bg-gray-700 transition"
  >
    AJOUTER AU PANIER
  </button>

  <hr className="mt-8 sm:w-4/5" />

  {/* Extra Info */}
  <div className="text-sm text-gray-500 mt-5 flex flex-col gap-2">
    <p>✅ Produit 100% original.</p>
    <p>💳 Paiement à la livraison disponible.</p>
    <p>🔄 Retour & échange facile sous 7 jours.</p>
  </div>
</div>

      </div>
      {/*----------Description And Review Section-----------*/}
      <div className="mt-12 px-4 sm:px-6">
  {/* Tabs */}
  <div className="flex border-b">
    <button className="px-5 py-3 text-sm font-medium border-b-2 border-black text-black">
      Description
    </button>
    <button className="px-5 py-3 text-sm font-medium text-gray-500 hover:text-black transition">
      Avis (5)
    </button>
  </div>

  {/* Content */}
  <div className="flex flex-col gap-4 border rounded-b-xl px-5 py-6 text-sm text-gray-600 leading-relaxed">
    <p>
      Un site de commerce électronique est une plateforme en ligne qui facilite
      l'achat et la vente de produits.
    </p>
    <p>
      Les sites Web de commerce électronique affichent généralement des produits
      ou des services seuls avec des descriptions détaillées.
    </p>
  </div>
</div>

      {/* --------Display related products-------- */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : <div className='opacity-0'></div>  
}

export default Product
