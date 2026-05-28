import "../styles/projects.css";

/* IMPORT IMAGES */

import aiDataAnalyst from "../assets/projects/ai-data-analyst.png";
import aiAgent from "../assets/projects/ai-agent.png";
import invoiceGenerator from "../assets/projects/invoice-generator.png";
import proposalGenerator from "../assets/projects/proposal-generator.png";
import documentIntelligence from "../assets/projects/document-intelligence.png";
import resumeMatcher from "../assets/projects/resume-matcher.png";
import stockNewsAnalyzer from "../assets/projects/stock-news-analyzer.png";
import ticketClassifier from "../assets/projects/ticket-classifier.png";

const projects = [

{
title:"AI Data Analyst",
img:aiDataAnalyst,
desc:"AI-powered data analysis system with charts, tables and insights.",
github:"https://github.com/yashasvi0403/AI-Data-Analyst",
live:"https://yashasvi0409-ai-data-analyst.hf.space"
},

{
title:"AI Agent",
img:aiAgent,
desc:"Multi-purpose AI Agent for smart automation tasks.",
github:"https://github.com/yashasvi0403/AI-Agent",
live:"https://yashasvi0409-ai-agent.hf.space"
},

{
title:"Automated Invoice Generator",
img:invoiceGenerator,
desc:"Generate invoices instantly using AI.",
github:"https://github.com/yashasvi0403/invoice-generator",
live:"https://yashasvi0409-automated-invoice-generator.hf.space/"
},

{
title:"Proposal Generator",
img:proposalGenerator,
desc:"Generate professional proposals automatically.",
github:"https://github.com/yashasvi0403/proposal_generator",
live:"https://yashasvi0403.github.io/proposal_generator/"
},

{
title:"Document Intelligence",
img:documentIntelligence,
desc:"Extract and analyze documents using AI.",
github:"https://github.com/yashasvi0403/Document_Intelligence",
live:"https://yashasvi0403.github.io/Document_Intelligence/"
},

{
title:"AI Resume Matcher",
img:resumeMatcher,
desc:"Match resumes with jobs using AI.",
github:"https://github.com/yashasvi0403/AI-Resume-Matcher",
live:"https://yashasvi0409-ai-resume-matcher.hf.space/"
},

{
title:"AI Stock News Analyzer",
img:stockNewsAnalyzer,
desc:"Analyze stock news and sentiment with AI.",
github:"https://github.com/yashasvi0403/Ai-Stock-News-Analyzer",
live:"https://yashasvi0409-ai-stock-news-analyzer.hf.space"
},

{
title:"AI Customer Ticket Classifier",
img:ticketClassifier,
desc:"Classifies support tickets intelligently.",
github:"https://github.com/yashasvi0403/AI-Customer-Support-Ticket-Classifier",
live:"https://ai-customer-support-ticket-classifier-9ecj7xuntc6mzszgxnm9ds.streamlit.app/"
}

];

export default function Projects(){

return(

<div className="page projectsPage">

<h1>My AI Projects</h1>

<div className="grid">

{projects.map((p,index)=>(

<div className="card" key={index}>

<img src={p.img} alt={p.title}/>

<h2>{p.title}</h2>

<p>{p.desc}</p>

<div className="btns">

<a href={p.github} target="_blank" rel="noreferrer">
<button>Github</button>
</a>

<a href={p.live} target="_blank" rel="noreferrer">
<button>Live Demo</button>
</a>

</div>

</div>

))}

</div>

</div>

)

}