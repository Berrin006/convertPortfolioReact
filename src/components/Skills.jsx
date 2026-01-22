import React from 'react';
import cPlusLogo from '../assets/C++_Logo.svg.png';
import cSharpLogo from '../assets/Csharp_Logo.png';
import javaLogo from '../assets/java.png';
import jsLogo from '../assets/javascript.png';
import pythonLogo from '../assets/Python-logo.png';
import htmlLogo from '../assets/html5.png';
import cssLogo from '../assets/CSS3_logo.png';

function Skills() {
    return (
        <section id="skills" className="about-section">
            <h2>Skills 🛠️</h2>

            <div className="skills-icons">
                <div className="skill-item">
                    <img src={cPlusLogo} alt="C++ logo" />
                </div>
                <div className="skill-item">
                    <img src={cSharpLogo} alt="C# logo" />
                </div>
                <div className="skill-item">
                    <img src={javaLogo} alt="Java logo" />
                </div>
                <div className="skill-item">
                    <img src={jsLogo} alt="JavaScript logo" />
                </div>
                <div className="skill-item">
                    <img src={pythonLogo} alt="Python logo" />
                </div>
                <div className="skill-item">
                    <img src={htmlLogo} alt="HTML5 logo" />
                </div>
                <div className="skill-item">
                    <img src={cssLogo} alt="CSS3 logo" />
                </div>
            </div>

            <div className="skill-list">
                <span>.NET</span>
                <span>Git & Version Control</span>
                <span>Cisco Networking Academy</span>
            </div>
        </section>
    );
}

export default Skills;
