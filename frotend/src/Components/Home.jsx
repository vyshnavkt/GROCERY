import React from "react";
import { Link } from "react-router-dom";
import './Home.css'

const Home = () => {
  return (
    <div>
  <section className="container2">
  <h2>Get a fresh Grocery<br></br>Enjoy Healty Life</h2>
  <button className="btn"><Link to='Shopnow/'style={{color:"inherit",textDecoration:"none"}}>Shop now</Link></button>
  </section>
  <section className="first">
    <div className="container3">
      <h1>Shop with ease with <br></br> our Grocery APP</h1>
      <p>Manage your cart easily<br></br>Reduce or add quantity an item<br></br>Easily add adress and delivery method</p>
      <img src="https://tse3.mm.bing.net/th/id/OIP.h1hARDqz_gR5v7Z37bwvWAHaFG?pid=ImgDet&w=174&h=101.91428571428571&c=7&dpr=1.3&o=7&rm=3" alt="" style={{width:"280px",height:"164px"}}/>
    </div>
    <div className="container4">
      <img src="https://static.vecteezy.com/system/resources/previews/007/095/458/non_2x/hand-use-smartphone-with-grocery-online-on-screen-over-blurred-supermarket-and-retail-store-in-shopping-mall-interior-background-photo.jpg" alt="" style={{width:'500px',height:'300px'}} />
    </div>
  </section>
  </div>




  );
};

export default Home;
