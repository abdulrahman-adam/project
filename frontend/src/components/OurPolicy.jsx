import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:textsm md:text-base text-gray-700'>
      <div>
        <img src={assets.exchange_icon} alt="" className='w-12 m-auto mb-5'/>
        <p className='font-semibold'>Politique d'échange facile</p>
        <p className='text-gray-400'>Nous offrons une politique d'échange gratuite</p>
      </div>

      <div>
        <img src={assets.quality_icon} alt="" className='w-12 m-auto mb-5'/>
        <p className='font-semibold'>Politique de retour de 7 jours</p>
        <p className='text-gray-400'>Nous offrons une politique de retour gratuite de 7 jours</p>
      </div>

      <div>
        <img src={assets.support_img} alt="" className='w-12 m-auto mb-5'/>
        <p className='font-semibold'>Meilleur support client</p>
        <p className='text-gray-400'>Nous fournissons un support client 24h/24 et 7j/7</p>
      </div>
    </div>
  )
}

export default OurPolicy
