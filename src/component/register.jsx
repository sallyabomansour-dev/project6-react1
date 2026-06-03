import { NavLink } from "react-router-dom";
import React from 'react';
import img8 from "../assets/sec65.jpg"; 
import Footer from "../component/footer.jsx"; 

// import img1 from '../assets/img1logo.jpg'; // استبدل بالمسار الصحيح للصورة



const Regist = () => {
    return (
        <>
        <div className="lg:text-md w-full lg:p-0 lg:text-[15px] text-[10px] px-5 tracking-[6px] text-lighter text-white  text-center">UNVEILING  THE DESIGNER  BEHIND  YOUR DIGITAL  SUCCESS</div>
<section id=" Regist" className="lg:flex mt-5 lg:flex-row sm:flex sm:flex-col  bg-black  item-center justify-center lg:flex-wrap lg:gap-x-2 lg:gap-y-2  space-y-5 bg-black w-[100%] m-auto lg:h-[700px] h-fit lg:p-0 p-4  overflow-hidden   ">
     <div className="lg:h-[700px] lg:w-[52%]  rounded-2xl  lg:self-end h-fit  p-[10px]  lg:p-[80px]  overflow-hidden"  >
                               <img className="   rounded-2xl h-[70%] object-full  w-full lg:w-[95%]"  src={img8} alt="" />
     </div>   
             <div className="grid lg:grid-cols-4 lg:grid-rows-5  lg:grid-rows-[100px] grid-rows-[50px] item-center lg:justify-start jusif-center lg:gap-x-2 lg:gap-y-0  gap-y-3 w-full  overflow-hidden lg:w-[41%] lg:h-[490px] h-fit   bg-black lg:p-5  p-2"         >
        <h2 className="lg:col-span-4 col-span-4  h-[50px] text-[#41cc94] text-center lg:text-start text-3xl  lg:text-5xl text-bolder">GET in touch</h2>
        <input className=" h-[50px] col-span-4 lg:col-span-2  text-[#41cc94]   lg:row-span-2   rounded-2xl capitalize p-3" type="text" required placeholder="FIRST NAME"/>
                <input className=" lg:col-span-2 col-span-4  text-[#41cc94]  lg:row-span-2   h-[50px] rounded-2xl ps-3 capitalize" type="text" required placeholder="LAST NAME"/>
        <input className=" h-[50px] lg:col-span-2 col-span-4  text-[#41cc94]  lg:row-span-3   rounded-2xl p-3 capitalize" type="email" required placeholder="ENTER YOUR EMAIL ADDRES"/>
        <input className=" h-[50px] lg:col-span-2 col-span-4  text-[#41cc94]  lg:row-span-3   rounded-2xl p-3 capitalize" type="number" required placeholder="ENTER YOUR  PHONE NUMBER"/>
<textarea  className=" h-[150px] lg:col-span-4 col-span-4  text-[#41cc94]   lg:row-span-4    w-full rounded-2xl p-3 capitalize" name="text" cols="4"rows="5"placeholder="MESSAGE"></textarea>
        {/* <button   className=" h-[50px] col-span-2 row-span-5 bg-[#41cc94] text-black text-bolder capitalize rounded-2xl p-3">send</button> */}
        




        <button class="relative group bg-[#41cc94] h-[50px] lg:col-span-2  col-span-4 row-span-5 text-black font-bold rounded-xl capitalize text-black overflow-hidden">
    <span class="absolute inset-0 bg-white transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
    <span class="relative z-10 capitalize">send</span>
</button>

        </div>    

</section>
<Footer/>

</>





    )
};

export default Regist;

