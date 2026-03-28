import React, { use } from 'react'
import Card from '../Card/Card';

const Models = ({aIModelsPromise, cards, setCards, totalPrice, setTotalPrice}) => {

    const aIModelsData = use(aIModelsPromise);


  return (

    <div className='py-20 space-y-10'>


    <div className='text-center space-y-6'>
      <h1 className='text-5xl font-bold'>Choose Your AI Model</h1>
      <p className='text-gray-400 text-2xl'>One subscription gives you access to all frontier AI models</p>
    </div>

    <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-hidden max-w-7xl mx-auto'>

    {
        aIModelsData.map(singleAIModelData => <Card singleAIModelData={singleAIModelData}  cards={cards} setCards={setCards}  totalPrice={ totalPrice} setTotalPrice={setTotalPrice}  key={singleAIModelData.id} />)
    }

    </div>

    </div>
  )
}

export default Models
