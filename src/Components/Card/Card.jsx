import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Card = ({singleAIModelData, cards, setCards,  totalPrice, setTotalPrice}) => {
    const { title, description, price, image} = singleAIModelData;

    const [isSubscribed, setIsSubscribed] = useState(false);

    const isExist = cards.find(card => card.id === singleAIModelData.id);

    const handleSubscribe = () => {
        setIsSubscribed((!isSubscribed));
        setCards([...cards, singleAIModelData]);
        setTotalPrice(totalPrice + price);
        toast.success('Item added to cart!')
    }
    
  return (
    <div className='shadow-lg rounded-lg p-4 space-y-5'>
      <div className='flex justify-center items-center h-56 bg-zinc-300 rounded-t-2xl'>
       <img src={image} className='h-40 w-40 object-contain'/>
      </div>
      <h2 className='text-2xl font-bold'>{title}</h2>
      <p>{description}</p>
      <p className='text-2xl font-bold'>${price}/month</p>
      <button onClick={handleSubscribe} disabled={isExist} className={`w-full bg-red-600 text-white rounded-2xl mt-5 text-2xl py-4 ${isExist && 'cursor-not-allowed'}`}>{isExist ?'Subscribed' : 'Subscribe Now'}</button>
    </div>
  )
}

export default Card
