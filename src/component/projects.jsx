// import { NavLink, Outlet } from "react-router-dom";
// import React from 'react';






// const Project = () => {
//     return (
// <section id="project"  className="flex flex-col item-center justifiy-between lg:gap-20 gap-10 bg-black w-full bg-black h-full p-1  pb-10 pt-20   overflow-hidden ">
//       <div className="flex flex-col items-center justify-center w-full text-white text-center leading-tight gap-2">
//         <h2 className="lg:text-5xl text-[25px] font-bold mt-4 leading-tight text-[#41cc94]  capitalize">My projects</h2>
//         <p className="lg:text-xl lg:p-0 text-[15px] px-5 tracking-widest text-white mt-10">My name is Sally Abomansour,I live in Syria,al sweida  city , these are some of my projects</p>
//       </div>
// <div className="flex items-center justify-between  lg:gap-20 sm:gap-[250px] container-fluid flex  font-bold lg:mt-5 capitalize  border border-gray-700 rounded-full h-fit sm:w-[80%] lg:w-[80%] m-auto ">
//             <NavLink className="text-[#41cc94]   sm:text-sm   lg:text-xl focus:bg-[#41cc94] focus:text-black bg-black hover:opacity-70  px-2 py-1 rounded-full  sm:px-10  lg:p-2 lg:px-20" to="myproject">project section</NavLink>
//             <NavLink className="text-[#41cc94]   sm:text-sm lg:text-xl  focus:bg-[#41cc94] focus:text-black bg-black  hover:opacity- py-1 px-2 rounded-full lg:p-2  sm:px-10 lg:px-20" to="login">login section</NavLink>
//             <NavLink className="text-[#41cc94]   sm:text-sm lg:text-xl focus:bg-[#41cc94] focus:text-black bg-black  hover:opacity-70 py-1 px-1  rounded-full lg:p-2   lg:px-20" to="regist">register section</NavLink>

// </div>




// <Outlet/>


// </section>

//     )
// };

// export default Project;

// import { NavLink } from "react-router-dom";
// import React, { useState } from 'react';
// import Myproject from "../component/mypro.jsx"
// import Login from "../component/login.jsx";
// import Regist from "../component/register.jsx";

// const Project = () => {
//   const [activeTab, setActiveTab] = useState('register section');

//   const tabs = ['project section', 'login section', 'register section'];

//   // محتوى كل قسم
//   const renderContent = () => {
//     switch (activeTab) {
//       case 'project section':
//         return (<Myproject />)
//       case 'login section':
//         return( <Login />)
//       case 'register section':
//         return (< Regist/>) // تأكد من استخدام المكون الصحيح هنا
//       default:
//         return null;
//     }
//   };

//   return (
//     <section id="project" className="flex flex-col items-center justify-between lg:gap-x-20 gap-10 bg-black w-full h-full p-1 pb-2 pt-[150px] overflow-hidden">
//       <div className="flex flex-col items-center justify-center w-full text-white text-center leading-tight gap-2">
//         <h2 className="lg:text-5xl text-[25px] font-bold mt-4 leading-tight text-[#41cc94] capitalize">My projects</h2>
//         <p className="lg:text-xl lg:p-0 text-[15px] px-5 tracking-widest text-white mt-10">My name is Sally Abomansour, I live in Syria, al Sweida city, these are some of my projects</p>
//       </div>
//       <div className="flex items-center justify-between lg:gap-20  sm:gap-[250px] container-fluid flex font-bold lg:mt-5 capitalize border border-gray-700 rounded-full h-fit sm:w-[80%] lg:w-[80%] m-auto">
//         {tabs.map((tab) => (
//           <NavLink
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={` sm:text-sm lg:text-xl   hover:opacity-70 px-2 py-1 rounded-full sm:px-10 lg:p-2 lg:px-20 transition-all ${
//               activeTab === tab ? 'bg-[#41cc94] text-black' :'bg-black text-white'
//             }`}
//           >
//             {tab}
//           </NavLink>
//         ))}
//       </div>

//       {/* محتوى القسم النشط */}
//       <div className="flex items-center justify-between lg:gap-20 sm:gap-[250px] container-fluid flex font-bold lg:mt-5 capitalize  rounded-full h-fit sm:w-[80%] lg:w-[100%] m-auto">
//         {renderContent()}
//       </div>
//     </section>
//   );
// };

// export default Project;
import { NavLink } from "react-router-dom";
import React, { useState } from 'react';
import Myproject from "../component/mypro.jsx";
import Login from "../component/login.jsx";
import Regist from "../component/register.jsx";

const Project = () => {
  const [activeTab, setActiveTab] = useState('register section');

  const tabs = ['project section', 'login section', 'register section'];

  // محتوى كل قسم
  const renderContent = () => {
    switch (activeTab) {
      case 'project section':
        return (<Myproject />);
      case 'login section':
        return (<Login />);
      case 'register section':
        return (<Regist />); // تأكد من استخدام المكون الصحيح هنا
      default:
        return null;
    }
  };

  return (
    <section id="project" className="flex flex-col items-center justify-between lg:gap-x-20 gap-10 bg-black w-full h-full p-1 lg:pb-2 pb-1 pt-[150px] overflow-hidden">
      <div className="flex flex-col items-center justify-center w-full text-white text-center leading-tight gap-2">
        <h2 className="lg:text-5xl text-3xl font-bold mt-4 leading-tight text-[#41cc94] capitalize">My projects</h2>
        <p className="lg:text-xl lg:p-0 text-[15px] px-5 tracking-widest text-white mt-10">My name is Sally Abomansour, I live in Syria, al Sweida city, these are some of my projects</p>
      </div>
      <div className="flex items-center justify-between lg:gap-20 bg-black sm:gap-[250px] container-fluid flex font-bold lg:mt-5 capitalize border border-gray-700 rounded-full h-fit sm:w-[80%] lg:w-[80%] m-auto">
        {tabs.map((tab) => (
          <NavLink
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative text-[#41cc94] sm:text-sm lg:text-xl px-3 py-2 rounded-full   lg:p-2 lg:px-20 transition-all overflow-hidden before:absolute before:left-0 before:top-0 before:h-full before:w-full before: bg-[#41cc94] before::text-black  before:-translate-x-full before:transition-transform before:duration-1000 before:ease-in-out  ${
              activeTab === tab ? 'before:translate-x-0 bg-[#41cc94] text-black' : 'bg-black text-white'
            }`}
          >
            {tab}
          </NavLink>
        ))}
      </div>

      {/* محتوى القسم النشط */}
      <div className="container-fluid  font-bold lg:mt-5 capitalize rounded-full h-fit sm:w-[80%] lg:w-[100%] m-auto">
        {renderContent()}
      </div>
    </section>
  );
};

export default Project;