import "../styles/about.css"

function About(){

const skills=[

"Frontend Development",
"UI/UX",
"Python",
"JavaScript",
"HTML",
"CSS",
"Git",
"GitHub",
"React",
"Node.js",
"FastAPI",
"REST API",
"MySQL",
"Machine Learning",
"NLP",
"FAISS",
"Sentence Transformers",
"RAG",

]

return(

<div className="aboutPage">    
<div className="aboutHero">

<h1>

About Me

</h1>

<p>

Adaptable and motivated Computer Science Engineering student passionate about AI, software development and building beautiful user experiences.

Fast learner with strong interest in new technologies and solving real-world problems using scalable products.

Experienced in AI tools, frontend systems, machine learning workflows and intelligent automation products.

</p>

</div>


<div className="stats">

<div className="statCard">

<h2>

8+

</h2>

<p>

AI Projects

</p>

</div>

<div className="statCard">

<h2>

3

</h2>

<p>

Internships

</p>

</div>

<div className="statCard">

<h2>

10+

</h2>

<p>

Certificates

</p>

</div>

</div>


<h2 className="heading">

Technical Skills

</h2>

<div className="skills">

{
skills.map((x,index)=>

<span key={index}>

{x}

</span>

)

}

</div>

</div>

)

}

export default About