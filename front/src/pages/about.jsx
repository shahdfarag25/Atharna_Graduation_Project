import React from "react";
import "../styles/about.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaFacebook } from "react-icons/fa";

import Fady from "../Assets/WhatsApp Image 2025-06-13 at 4.59.35 AM.jpeg";
import shahdf from "../Assets/WhatsApp Image 2025-06-13 at 5.05.17 AM.jpeg";
import jana from "../Assets/WhatsApp Image 2025-06-13 at 5.05.24 AM.jpeg";
import ziad from "../Assets/WhatsApp Image 2025-06-13 at 4.27.31 AM.jpeg";

import Background from "../Assets/bggg.jpg";
import Navbar from "../components/Navbar";

const team = [
  {
    name: "Ziad Wael",
    role: "Frontend Developer",
    img: ziad,
    facebook: "https://www.facebook.com/ziad.wael.5011",
    github: "https://github.com/ziadwael2512",
    email: "ahmed@example.com",
  },
  {
    name: "Fady Nabil",
    role: "Backend Developer",
    img: Fady,
    facebook: "https://www.facebook.com/fady.nabil.75839",
    github: "https://github.com/fady1010",
    email: "fadyne303040@gmail.com",
  },
  {
    name: "Shahd farag",
    role: "Project Manager",
    img: shahdf,
    facebook: "https://www.facebook.com/shosho.hassan.355",
    github: "https://github.com/omar",
    email: "omar@example.com",
  },
  {
    name: "Shahd Sharaf",
    role: "UX Designer",
    img: Background,
    facebook: "https://www.facebook.com/shahd.sharaf.35",
    github: "https://github.com/sara",
    email: "sara@example.com",
  },
  {
    name: "Jana sharaka",
    role: "DevOps Engineer",
    img: jana,
    facebook: "https://www.facebook.com/jana.sharaka.9",
    github: "https://github.com/youssef",
    email: "youssef@example.com",
  },
  {
    name: "Menna Abdelkhater",
    role: "Content Specialist",
    img: Background,
    facebook: "https://linkedin.com/in/fatma",
    github: "https://github.com/fatma",
    email: "fatma@example.com",
  },
];

function About() {
  return (
    <div className="about-page">
      <Navbar />
      <h1 className="about-title">Meet the Team</h1>
      <p className="about-intro">
        Our graduation project, <strong>آثارنا (Atharna)</strong>, is a cultural platform that documents historical artifacts, sites, and facts. We aim to raise awareness about preserving Egyptian heritage through modern tools like image recognition, community sharing, and educational content.
      </p>

      <div className="team-grid">
        {team.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.img} alt={member.name} className="team-img" />
            <div className="team-info">
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </div>
            <div className="team-links">
              <a href={member.facebook} target="_blank" rel="noreferrer">
                <FaFacebook />
              </a>
              <a href={member.github} target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a href={`mailto:${member.email}`} target="_blank" rel="noreferrer">
                <FaEnvelope />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;