import React from 'react'

const NewsLetterBox = () => {
    const onSubmitHandler = (event) => {
        event.preventDefault();
    }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Abonnez-vous maintenant et obtenez 20% de réduction</p>
      <p className='text-gray-400 mt-3'>
        Inscrivez-vous à notre newsletter et découvrez en avant-première nos nouveautés, nos offres exclusives et 
        nos meilleures ventes pour hommes, femmes et enfants.
        Abonnez-vous dès aujourd'hui et recevez les dernières actualités mode directement dans votre boîte mail !
      </p>
      <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={onSubmitHandler}>
        <input type="email" placeholder="Entrez votre email" className="w-full sm:flex-1 outline-none" required/>
        <button type="submit" className='bg-black text-white text-xs px-10 py-4'>S'ABONNER</button>
      </form>
    </div>
  )
}

export default NewsLetterBox
