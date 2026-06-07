import "../styles/experience.css"

function Experience(){

const exp=[

{
company:"Scriptbees",

role:"Software Development Intern",

time:"6 Months Internship",

emoji:"🚀",

desc:"Worked on real-world software applications, optimized workflows, collaborated on development tasks and gained hands-on industry experience."
},

{
company:"Buoyant Software Solutions",

role:"Frontend Development Intern",

time:"2 Months Internship",

emoji:"💻",

desc:"Designed responsive UI components, improved user experience and worked on frontend development projects."
},

{
company:"Info Bharat",

role:"Software Development Trainee",

time:"1 Month Training",

emoji:"⚡",

desc:"Worked on debugging, implementation and software development practices while gaining practical exposure."
}

]

return(

<div className="expPage">
        
<h1 className="expTitle">

Experience Journey

</h1>

<div className="timeline">

{

exp.map((x,index)=>(

<div className="expCard" key={index}>

<div className="circle"></div>

<div className="expContent">

<div className="badge">

{x.time}

</div>

<h2>

{x.emoji} {x.company}

</h2>

<h3>

{x.role}

</h3>

<p>

{x.desc}

</p>

</div>

</div>

))

}

</div>

</div>

)

}

export default Experience