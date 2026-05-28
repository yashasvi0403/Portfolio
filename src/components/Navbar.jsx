import "../styles/navbar.css";

import { Link } from "react-router-dom";

import { FaMoon, FaSun } from "react-icons/fa";

function Navbar({darkMode,setDarkMode}){

return(

<nav className="navbar">

<h1 className="logo">
Yashasvi Portfolio
</h1>

<div className="navLinks">

<Link to="/">Home</Link>

<Link to="/about">About</Link>

<Link to="/projects">Projects</Link>

<Link to="/experience">Experience</Link>

<Link to="/certificates">Certificates</Link>

<Link to="/contact">Contact</Link>

<button
className="themeBtn"
onClick={()=>setDarkMode(!darkMode)}
>

{
darkMode
?
<FaSun/>
:
<FaMoon/>
}

</button>

</div>

</nav>

)

}

export default Navbar;