import "../styles/certificates.css";

import aws from "../assets/certificates/aws.jpeg";
import iit from "../assets/certificates/iit.jpeg";
import iit2 from "../assets/certificates/iit2.jpeg";

import kaggle from "../assets/certificates/kaggle.png";
import kaggle2 from "../assets/certificates/kaggle2.png";

import matlab from "../assets/certificates/matlab.png";

import nasa from "../assets/certificates/nasa.jpeg";
import nasa2 from "../assets/certificates/nasa2.jpeg";

import ncc from "../assets/certificates/ncc.jpeg";

const certs = [
{
img: aws,
title: "AWS Certification",
issuer: "Amazon Web Services"
},

{
img: iit2,
title: "AI with ML Workshop Certificate",
issuer: "IIT Hyderabad"
},

{
img: nasa2,
title: "Asteroid Hunters Certificate",
issuer: "NASA"
},

{
img: kaggle2,
title: "Python Certificate",
issuer: "Kaggle"
},

{
img: matlab,
title: "MATLAB Certification",
issuer: "MATLAB"
},

{
img: nasa,
title: "Star Seekers Certificate",
issuer: "NASA & IASC"
},

{
img: iit,
title: "AIOT Workshop Certificate",
issuer: "IIT Hyderabad"
},

{
img: ncc,
title: "NCC 'A' Certificate",
issuer: "National Cadet Corps"
},

{
img: kaggle,
title: "Intro to Programming Certificate",
issuer: "Kaggle"
},
];

function Certificates() {
return (

<div className="certPage">    
<h1 className="certTitle">
My Certifications
</h1>

<div className="certGrid">

{certs.map((c,index)=>(

<div className="certCard" key={index}>

<img src={c.img} alt={c.title}/>

<div className="certContent">

<h2>{c.title}</h2>

<p>{c.issuer}</p>

</div>

</div>

))}

</div>

</div>

)
}

export default Certificates;