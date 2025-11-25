import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Components/Home'
import SignUp from './Components/Signup'
import Shopnow from './Components/Shopnow';
import Cart from './Components/Cart';
import ThankYou from './Components/Thanks';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Services from './Components/Services';
import Contact from './Contact';


const App = () => {
  return (
    <BrowserRouter>
    {/* <Layout> */}
    <Navbar/>
    <Routes>
      <Route path='/' element ={<Home/>}/>
      <Route path='/about' element ={<About/>}/>
      <Route path='/service' element ={<Services/>}/>
      <Route path='/contact' element ={<Contact/>}/>

      <Route path="/Signup" element={<SignUp />} />
      <Route path="/Shopnow" element={<Shopnow />} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/thank-you" element={<ThankYou />} />

     


      

    </Routes>
    {/* </Layout> */}
 

    </BrowserRouter>
  )
}

export default App