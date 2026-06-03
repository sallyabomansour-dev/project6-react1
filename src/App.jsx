import Home from "./component/home.jsx"; 
import Footer from "./component/footer.jsx"; 
import Header from "./component/header.jsx";
import Skill1 from "./component/skill.jsx";
import Project from "./component/projects.jsx"; 
import Myproject from "./component/mypro.jsx"
import Login from "./component/login.jsx";
import Regist from "./component/register.jsx"
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";


const scrollToHash = (hash) => {
  if (hash) {
    const id = hash.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }
};
const ScrollToSection = () => {
  const location = useLocation();

  useEffect(() => {
    // عند تغيير المسار، قم بالتمرير إلى القسم المحدد في الهاش
    scrollToHash(location.hash);
  }, [location]);

  return null; // هذا المكون لا يعرض شيء، فقط يقوم بالتمرير
};
function App() {
  return (
<Router>
<ScrollToSection/>
<Header/>
        <Home />
        <Skill1 />
        <Project/>
              <Routes>

        <Route
          path="/"
          element={
           
             <Header/> }/>

        <Route
          path="/home"
          element={
           
              <Home/>}/>
              
                      <Route
          path="/skill"
          element={
           
              <Skill1/>}/>




                    <Route  path="/project"  element = {<Project/>} >

                <Route  path="myproject"  element = {<Myproject/>} />
                  <Route  path="login"  element = {<Login/>} />
                                    <Route  path="regist"  element = {<Regist/>} />
                                            <Route
          path="footer"
          element={
           
              <footer/>}/><Route/>



            </Route>

      </Routes>
    </Router>
  );
}

export default App;
