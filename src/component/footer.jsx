import { NavLink } from "react-router-dom";
import React from 'react';
import img8 from "../assets/sec65.jpg"; 

// import img1 from '../assets/img1logo.jpg'; // استبدل بالمسار الصحيح للصورة



const Footer = () => {
    return (
 <div id="footer" className=" h-fit text-white font-sans">
      

      <div className="flex flex-col items-center lg:relative lg:p-10 p-4 justify-center mt-10">
        <div className="bg-white text-black lg:py-8 lg:px-4 p-2  bg-pink-900 rounded-2xl lg:w-4/5 w-full lg:absolute -top-[120%] flex lg:flex-row flex-col  lg:gap-5 gap-y-5 items-center lg:justify-between justify-center shadow-lg">
          <div >
            <h2 className="lg:text-xl text-lg font-bold lg:text-start text-center">See My Projects At Once & leave</h2>
            <p className="text-gray-600 lg:text-start text-center" >Here Your E-mail Address</p>
          </div>
          <div className=" relative  flex h-[50px]  gap-2     lg:w-[50%] w-full">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="border border-gray-300 p-3 h-[54px]  bg-black text-[#41cc94] rounded-xl flex-grow outline-none"
            />
            {/* <button className="bg-[#41cc94] absolute right-1 top-1  text-black text-white px-8 py-2 rounded-lg font-bold">
              Submit
            </button> */}
                          <NavLink className="w-0" to="/#home">  <button  class="relative group  absolute right-[111px] top-[2px]   bg-[#41cc94] h-[50px] px-8 py-2  lg:col-span-2  col-span-4 row-span-5 text-black font-bold rounded-xl capitalize text-black overflow-hidden">
    <span class="absolute inset-0 bg-white absolute  transform -translate-x-full  rounded-xl  transition-transform duration-300 group-hover:translate-x-0"></span>
    <span class="relative z-10 capitalize">send</span>
</button></NavLink>

          </div>
        </div>
      </div>
            <nav className="flex lg:flex-row flex-col items-center justify-between p-6 px-10">
        <NavLink  to="#home" className="text-3xl lg:text-start  text-center lg:w-full   m-4 m-auto w-full   font-bold">Portifolio</NavLink>
        <div className="flex items-center justify-end gap-8 p-2 px-10">
                    <NavLink className="icon-1 lg:flex  hidden  " to="https://www.facebook.com" target="_blank"   >
 <i class="fab fa-facebook text-white text-md lg:text-xl rounded-full hover:bg-white hover:text-black hover:transition duration-500  hover:scale-105 border border-[#41cc94] p-[9px] "></i>

            </NavLink>
                        <NavLink  className="icon-1  lg:flex  hidden " to="https://www.instagram.com" target="_blank"     >
  <i class="fab fa-instagram text-white text-md   lg:text-xl   rounded-full  hover:bg-white hover:text-black  hover:transition duration-700  hover:scale-105 hover:scale-[1] border border-[#41cc94] p-[9px] "></i>

            </NavLink>
            <NavLink  className="icon-1  lg:flex  hidden " to="https://www.linkedin.com" target="_blank"  >
    <i class="fab fa-linkedin text-white text-md  lg:text-xl  rounded-full  hover:bg-white hover:text-black  hover:transition duration-700  hover:scale-105 border border-[#41cc94] p-[9px]"></i>


            </NavLink>
            <NavLink  className="icon-1  lg:flex  hidden " to="https://www.github.com" target="_blank"    >
    <i class="fab fa-github  text-white text-md lg:text-xl  rounded-full  hover:bg-white hover:text-black  hover:transition duration-700  hover:scale-105 border border-[#41cc94] p-[9px] "></i>

            </NavLink>

</div>
      </nav>
      <div className="flex justify-end p-5 pb-5 item-start ">
        <p className="text-gray-400 tracking-[2px] lg:text-md capitlize text-center text-sm">-- &copy;
 copyrights 2026--all rights reseved here by sally abo mansour</p>
      </div>

    </div>
  );






};

export default Footer;

