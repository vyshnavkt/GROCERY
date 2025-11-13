import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Components/Home'
import SignUp from './Components/Signup'
import Layout from './Components/Layout';
import Shopnow from './Components/Shopnow';
import Cart from './Components/Cart';
import ThankYou from './Components/Thanks';


const App = () => {
  return (
    <BrowserRouter>
    <Layout>
    <Routes>
      <Route path='/' element ={<Home/>}/>
      <Route path="/Signup" element={<SignUp />} />
      <Route path="/Shopnow" element={<Shopnow />} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/thank-you" element={<ThankYou />} />

     


      

    </Routes>
    </Layout>
 

    </BrowserRouter>
  )
}

export default App