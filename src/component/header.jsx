

import { NavLink } from "react-router-dom";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faFacebook, faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import img1 from '../assets/img1logo.jpg'; // استبدل بالمسار الصحيح للصورة
import "../style/all.css"
const Header = () => {
    return (
        <nav className="flex items-center lg:justify-between justify-between gap-10  lg:gap-10 bg-black lg:w-full h-20 z-30   w-[100%] m-auto  lg:p-4  overflow-hidden fixed top-0 left-0 right-0  border-white" >
            <NavLink to="#home"  className="lg:w-[500px] w-[50%] p-4    mt-3 lg:-ms-20 -ms-[70px] ">
                   
            <img className="w-full lg:w-[650px] lg:h-[100px]   h-[90px]  lg:m-auto"  src={img1} alt="وصف الصورة" />
     
</NavLink>
<div className="flex items-center justify-end  lg:gap-10 bg-black gap-[1px] lg:w-full w-[30%] container-fluid  font-bold me-2 capitalize  ">
            <NavLink  className="  text-white text-sm  lg:text-lg focus:bg-[#41cc94] focus:text-black  bg-black hover:opacity-70  rounded-full px-3" to="/#home">Home</NavLink>
            <NavLink  className="   text-white  text-sm  lg:text-lg  focus:bg-[#41cc94] focus:text-black  bg-black  hover:opacity-70  rounded-full px-3" to="/#skill">Skill</NavLink>
            <NavLink  className="  text-white  text-sm  lg:text-lg  focus:bg-[#41cc94] focus:text-black bg-black  hover:opacity-70   rounded-full px-3" to="/#project">Projects</NavLink>
            <NavLink  className="  text-white  text-sm  lg:text-lg focus:bg-[#41cc94] focus:text-black  bg-black  hover:opacity-70   rounded-full px-3" to="/#about">about</NavLink>
                        <NavLink  className=" text-white  text-sm  focus:bg-[#41cc94] focus:text-black lg:text-lg  bg-black  hover:opacity-70   rounded-full px-3" to="/#footer">Footer</NavLink>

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

           <NavLink className="cvdon     overflow-hidden"> 

            {/* <button className=" cv  rounded-xl capitalize text-black px-3 py-2  lg:px-4 lg:py-2   hover:text-black bg-[#41cc94]  text-sm   lg:text-lg">downloud cv</button> */}
<button class="relative group bg-[#41cc94] text-black font-bold rounded-xl capitalize text-black px-3 py-2  lg:px-4 lg:py-2 overflow-hidden">
    <span class="absolute inset-0 bg-white transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
    <span class="relative z-10">downloud cv</span>
</button>

            </NavLink></div>
        </nav>
    );
};

export default Header;


