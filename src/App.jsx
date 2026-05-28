import "./App.css";

import { useState,useEffect } from "react";

import { Routes,Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";

function App(){

const [darkMode,setDarkMode]=useState(true);

useEffect(()=>{

if(darkMode){

document.body.classList.add("dark");

document.body.classList.remove("light");

}

else{

document.body.classList.add("light");

document.body.classList.remove("dark");

}

},[darkMode]);

return(

<div>

<Navbar
darkMode={darkMode}
setDarkMode={setDarkMode}
/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/about" element={<About/>}/>

<Route path="/projects" element={<Projects/>}/>

<Route path="/experience" element={<Experience/>}/>

<Route path="/certificates" element={<Certificates/>}/>

<Route path="/contact" element={<Contact/>}/>

</Routes>

</div>

)

}

export default App;