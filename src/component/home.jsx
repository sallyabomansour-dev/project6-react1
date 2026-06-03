import { NavLink } from "react-router-dom";
import img2 from '../assets/img667.jpg'; 
import React from 'react';
import { TypeAnimation } from 'react-type-animation';

const MyComponent = () => {
  return (
    <div>
      <TypeAnimation  className="lg:text-5xl text-3xl font-bold mt-4 leading-tight w-full  capitalize  text-[#41cc94]"
        sequence={[
          'Front End developer',
          5000,     
          ' front end React.js',  
          5000,       
          'Web Development', 
          5000,       
          () => {
            console.log('Done sequences!');
          },
        ]}
        wrapper="h2"
        cursor={true}
        repeat={Infinity}
      
      />
    </div>
  );
};







const Home = () => {
    return (
<section id="home"  className="lg:flex lg:flex-row flex flex-col item-center justifiy-center bg-black w-full lg:h-screen h-fit overflow-hidden p-5 ">
    <div className="lg:w-[60%] lg:ps-20 lg:pt-[200px] pt-[80px] w-[100%] border-b-white lg:space-y-10 space-y-3">
          <span className="  rounded-2xl p-1 text-gray-400 lg:text-4xl text-sm lg:mb-12 lg:border-0  border-[0.1px]  border-gray-900  capitalize">Welcome All In My Portifolio</span>
          <h2 className="lg:text-5xl text-3xl font-bold mt-4 leading-tight text-white capitalize">
            Hi! I'm sally abo mansour, 
          </h2>
          <MyComponent />
          <h5 className="text-gray-400 mb-12 lg:w-[70%] w-[100%]">It is a long established  fact that a reader will be distracted  by the readable content  of a page when looking  at its layout</h5>



          <button class="relative group bg-[#41cc94] text-black font-bold  px-8 py-2 rounded-full text-md text-left uppercase overflow-hidden">
    <span class="absolute inset-0 bg-white transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
    <span class="relative z-10">contact us</span>
</button>
          <NavLink><i className="fa-solid fa-chevron-right text-[#41cc94] border border-[#41cc94] bg-black  rounded-2xl ms-4 hover:translate-x-2 transition delay-250  my-2 p-2"></i></NavLink>
        </div>
<div className=" slide-down lg:w-[50%] m-auto lg:py-15 py-2  lg:mt-[70px] w-[80%]  align-middle lg:h-[650px]  -z-1">  
            <img className="rounded-full h-full object-fit  w-[100%]"  src={img2} alt="" />
     </div>

</section>

    )
};

export default Home;

