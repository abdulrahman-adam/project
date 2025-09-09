import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import React from 'react'

const About = () => {
  return (
    <div style={{padding: "15px 35px"}}>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'À PROPOS'} text2={'NOUS'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16 justify-between home'>
        <img src={assets.about_img} alt="" className='w-full md:max-w-[450px]'/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
            <p>Ayacodia est né d'une passion pour l'innovation et d'un désir de révolutionner la façon dont les gens achètent en ligne. Notre voyage a commencé avec une idée simple : fournir une plateforme où le client peut facilement découvrir, explorer et acheter une large gamme de produits dans le confort de son domicile.</p>
            <p>Depuis notre création, nous travaillons sans relâche pour proposer une sélection variée de produits de haute qualité, adaptés à tous les goûts et préférences. De la mode et de la beauté à l'électronique et aux essentiels pour la maison, nous proposons une vaste collection provenant de marques et de fournisseurs de confiance.</p>
            <b className='text-gray-800'>Our Mission</b>
            <p>Chez Ayacodia, notre mission est d'offrir à nos clients choix, commodité et confiance. Nous nous engageons à offrir une expérience fluide et au-delà de leurs attentes, de la navigation à la commande, en passant par la livraison et bien plus encore.</p>
        </div>
      </div>
       <div className='text-xl py-4'>
          <Title text1={'POURQUOI'} text2={'CHOISISSEZ-NOUS'}/>
        </div>

        <div className='flex flex-col md:flex-row text-sm mb-20'>
            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Assurance qualité:</b>
                <p className='text-gray-600'>Nous sélectionnons et contrôlons méticuleusement chaque produit pour garantir qu'il répond à nos normes de qualité strictes.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Commodité:</b>
                <p className='text-gray-600'>Grâce à notre interface conviviale et à notre processus de commande sans tracas, faire du shopping n'a jamais été aussi simple.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Service client exceptionnel:</b>
                <p className='text-gray-600'>Notre équipe de professionnels dévoués est là pour vous accompagner, en veillant à ce que votre satisfaction soit notre priorité absolue.</p>
            </div>
        </div>
        <NewsLetterBox/>
    </div>
  )
}

export default About
