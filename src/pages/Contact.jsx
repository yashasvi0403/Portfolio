import "../styles/contact.css";

import {
FaEnvelope,
FaPhoneAlt,
FaMapMarkerAlt,
FaGithub,
FaLinkedin,
FaRocket
} from "react-icons/fa";

function Contact() {

return (

<div className="contactPage">

<div className="contactHero">

<h1>
Let's Build Something Amazing Together
</h1>

<p>
Open for Frontend, AI and Software opportunities.
I love creating modern digital experiences and impactful products.
</p>

</div>

<div className="contactBox">

<div className="contactItem">

<div className="iconBox">
<FaEnvelope />
</div>

<div className="contactInfo">
<h2>Email</h2>
<p>yashasvi.kadiyala@gmail.com</p>
</div>

</div>

<div className="contactItem">

<div className="iconBox">
<FaPhoneAlt />
</div>

<div className="contactInfo">
<h2>Phone</h2>
<p>+91 8639408268</p>
</div>

</div>

<div className="contactItem">

<div className="iconBox">
<FaMapMarkerAlt />
</div>

<div className="contactInfo">
<h2>Location</h2>
<p>Hyderabad, India</p>
</div>

</div>

</div>

<div className="socialArea">

<a
href="https://github.com/yashasvi0403"
target="_blank"
rel="noreferrer"
>
<FaGithub />
</a>

<a
href="https://www.linkedin.com/in/kadiyala-yashasvi-08503a280/"
target="_blank"
rel="noreferrer"
>
<FaLinkedin />
</a>

</div>

<a
href="mailto:yashasvi.kadiyala@gmail.com"
className="hireBtn"
>
<FaRocket />
Hire Me
</a>

</div>

);

}

export default Contact;