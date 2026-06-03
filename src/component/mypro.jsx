import { NavLink } from "react-router-dom";
import React from 'react';
import pro1 from '../assets/proj1.jpg'; 
import pro2 from '../assets/proj2.jpg'; 
import pro3 from '../assets/pro4.jpg'; 
import pro4 from '../assets/projejs.jpg'; 
import pro5 from '../assets/task5.jpg'; 
import pro6 from '../assets/car.jpg'; 







const Myproject = () => {
    return (
<section  className="lg:flex lg:flex-row sm:flex sm:flex-col    item-center justify-center lg:flex-wrap lg:gap-x-0 lg:gap-y-2  space-y-5 bg-black w-[100%] m-auto lg:h-screen h-fit lg:p-0 p-4  overflow-hidden   ">
                       
          <div className=" hovimg lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto -z-1  relative   overflow-hidden lg:rounded-3xl " >         
              <div className="flex flex-col text-center space-y-4 overflow-hidden  opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase ">denim & dimond</h2>
            <h5 className="text-white text-xl w-100  text-bold ">simple project with html3 &css</h5> </div> 

                          <img className="lg:rounded-3xl  brightness-[0.9] shadow-lg shadow-[#41cc94]/50 h-[100%] object-fit  w-[100%]"  src={pro1} alt="" />
            </div>
                      <div className=" filt  hovimg lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto relative overflow-hidden lg:rounded-3xl" >
              <div className="flex flex-col text-center space-y-4 overflow-hidden opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase ">appartment site</h2>
            <h5 className="text-white text-xl w-100  text-bold ">simple project with html3 &css</h5> </div> 

            <img className="lg:rounded-3xl  shadow-lg shadow-[#41cc94]/50  brightness-[0.9] h-[100%] object-fit  f w-[100%]"  src={pro2} alt="" /> 
            </div>
                                  <div className=" hovimg lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto  relative overflow-hidden lg:rounded-3xl" >
              <div className="flex flex-col text-center space-y-4 overflow-hidden opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase">step up site</h2>
            <h5 className="text-white text-xl w-100  text-bold ">simple project with html3 & tailwind</h5> </div> 

            <img className="lg:rounded-3xl    shadow-lg shadow-[#41cc94]/50  brightness-[0.9]  h-[100%] object-fit  w-[100%]"  src={pro3} alt="" /></div>
                                              <div className=" hovimg  lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto  relative overflow-hidden lg:rounded-3xl" >
              <div className="flex flex-col text-center space-y-4 overflow-hidden  opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase ">courses site</h2>
            <h5 className="text-white text-xl w-100  text-bold ">project with html3 &css & javascript</h5> </div> 

            <img className="lg:rounded-3xl   shadow-lg shadow-[#41cc94]/50  brightness-[0.9]   h-[100%] object-fit  w-[100%]"  src={pro4} alt="" /></div>
                                              <div className=" hovimg lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto  relative overflow-hidden lg:rounded-3xl" >
              <div className="flex flex-col text-center space-y-4 overflow-hidden  opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase ">task jewilery</h2>
            <h5 className="text-white text-xl w-100  text-bold ">simple project with html3 &css</h5> </div> 

            <img className="lg:rounded-3xl  shadow-lg shadow-[#41cc94]/50  brightness-[0.8]  h-[100%] object-fit  w-[100%]"  src={pro5} alt="" /></div>
                                              <div className=" hovimg lg:h-[42%] lg:w-[28%] w-[100%] h-[100%] m-auto  relative overflow-hidden lg:rounded-3xl" >
              <div className="flex flex-col text-center space-y-4  overflow-hidden opacity-0 hover:opacity-100 transition-opacity duration-100  absolute  z-20 w-full h-full  item-center justify-center">
                 <h2 className="text-[#41cc94] text-3xl text-bold uppercase ">infiniti</h2>
            <h5 className="text-white text-xl w-100  text-bold ">simple project with bootstrap</h5> </div> 

            <img className="lg:rounded-3xl  brightness-[0.9] shadow-lg shadow-[#41cc94]/50   h-[100%] object-fit  w-[100%]"  src={pro6} alt="" /></div>


</section>

    )
};

export default Myproject;

