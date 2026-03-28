import React from 'react'
import { toast } from 'react-toastify'

const Carts = ({ cards, setCards, totalPrice, setTotalPrice}) => {


  const handlePurchase = () => {
    toast.success('Payment successful!');
    setCards([]);
  }

  const handleDeleteCard = (card) => {
    
    setCards(cards.filter(singleCard => singleCard.id !== card.id));
    setTotalPrice(totalPrice - card.price);
    toast.success('Item deleted!');
  }
  return (
    <div>
      <h2 className='text-5xl font-bold ml-[23%]'>Your Cart</h2>
      {!cards.length ? <p className='text-center text-2xl font-bold m-6'>cart is emply</p> :
        cards.map(card => <div key={card.id}>

          <div className='flex justify-between max-w-5xl mx-auto border rounded-2xl bg-gray-100 space-y-5 p-3 my-12' >

          <div className='flex items-center gap-2'>

          <div>
            <img className='w-20 h-20 object-contain' src={card.image} />
          </div>

          <div className='space-y-3 text-gray-500'>
            <h2 className='text-2xl font-bold'>{card.title}</h2>
            <p>{card.description}</p>
          </div>

          </div>

          <div className='flex items-center gap-6'>
            <div>
              <p className='text-3xl font-bold'>${card.price}</p>
              <p>per month</p>
            </div>
            <p onClick={() => handleDeleteCard(card)} className='text-xl font-thin btn bg-red-400 text-white rounded-full'>X</p>
          </div>


          </div>
          </div>)
}

            { cards.length &&
          <div className='space-y-8'>

              <div className='bg-black flex justify-between max-w-5xl mx-auto border rounded-2xl py-4 text-4xl px-12 font-bold'>
            <h2 className='text-white '>Total</h2>
            <p className='text-red-400'>${totalPrice}</p>
          </div>

          <div className='flex justify-center'>

            <button onClick={handlePurchase} className='w-5xl mx-auto bg-red-600 text-white rounded-2xl mt-5 text-2xl py-4 mb-12 shadow-2xl'>Proceed to Checkout</button>
          </div>
      </div>
          }
          
    </div>
  )
}

export default Carts
