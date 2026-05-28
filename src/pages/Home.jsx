import "../styles/home.css";

import profile from "../assets/profile.jpg";
import resume from "../assets/resume.pdf";

import {
FaGithub,
FaLinkedin,
FaDownload
} from "react-icons/fa";

import { Typewriter } from "react-simple-typewriter";

function Home() {

return (

<section className="home">

<div className="overlay"></div>

<div className="left">

<div className="tag">
🚀 OPEN TO INTERNSHIPS & SOFTWARE ROLES
</div>

<h3>
Hello, I'm
</h3>

<h1>
Kadiyala Yashasvi
</h1>

<h2>

<Typewriter
words={[
"Frontend Developer",
"AI Enthusiast",
"Software Developer",
"Machine Learning Learner",
"Creative UI Designer"
]}
loop={0}
cursor
cursorStyle="|"
typeSpeed={70}
deleteSpeed={40}
/>

</h2>

<p>

Passionate Computer Science Engineer focused on building modern web applications, intelligent AI-powered solutions, and beautiful user experiences that create real-world impact.

</p>

<div className="btns">

<a
href={resume}
target="_blank"
rel="noreferrer"
className="resumeBtn"
>

<FaDownload />

Resume

</a>

<a
href="https://github.com/yashasvi0403"
target="_blank"
rel="noreferrer"
className="icon"
>

<FaGithub />

</a>

<a
href="https://www.linkedin.com/in/kadiyala-yashasvi-08503a280/"
target="_blank"
rel="noreferrer"
className="icon"
>

<FaLinkedin />

</a>

</div>

</div>

<div className="right">

<div className="glow"></div>

<div className="imgBox">

<img
src={profile}
alt="profile"
/>

</div>

</div>

</section>

);

}

export default Home;