import React, { Suspense, useState } from 'react'
import NavBar from './Components/Navbar/Navbar'
import Banner from './Components/Banner/Banner'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Carts from './Components/Carts/Carts'


const fetchAIModels = async () => {
  const res = await fetch('/models.json');
  return res.json();
}


const App = () => {

  const [activeTab, setActiveTab] = useState(111);

  const [cards, setCards] = useState([]);

  const [totalPrice, setTotalPrice] = useState(0);


  

  const aIModelsPromise = fetchAIModels(); 
  return (
    <div>
      <NavBar />
      <Banner />


<div className="tabs tabs-box flex justify-center bg-transparent border-none">
  <input onClick={() => setActiveTab(111)} type="radio" name="my_tabs_1" className={`tab rounded-full w-40 ${activeTab === 111 ? 'bg-red-600 text-white' : 'bg-gray-100'}`} aria-label="Models" />
  <input onClick={() => setActiveTab(222)} type="radio" name="my_tabs_1" className={`tab rounded-full w-40 ${activeTab === 222 ? 'bg-red-600 text-white' : 'bg-gray-100'}`} aria-label={`Carts(${cards.length})`} />
</div>

      <Suspense fallback={<span className="loading loading-dots loading-xl ml-[50%]"></span>}>
      {
        activeTab === 111 ?
        <Models aIModelsPromise={aIModelsPromise} cards={cards} setCards={setCards} totalPrice={totalPrice} setTotalPrice={setTotalPrice} /> :
        <Carts cards={cards} setCards={setCards} totalPrice={totalPrice} setTotalPrice={setTotalPrice} />
      }
      </Suspense>
      <Footer />
    </div>
  )
}

export default App
