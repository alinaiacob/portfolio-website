import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="about-content">
             <h2>About Me</h2>
             <div className="about-text">
                <img src="gallery\play-icon.png" alt="graduation" />
                <p>Graduated from Faculty of Cybernetics, Statistics and Informatic Economics in 2025 - <span>Informatic Economics Specialization</span></p>
            </div>
            <div className="about-text">
                <img src="gallery\play-icon.png" alt="graduation" />
                <p>Interested in data science, AI and finances</p>
            </div>
            <div className="about-text">
                <img src="gallery\play-icon.png" alt="graduation" />
                <p>I have a rigurours work ethic and I am open to new challenges</p>
            </div>
        
            </div>
            <div className="about-image">
                <img src="gallery\img.jpg"/>
            </div>

        </section>
    )
}
export default About;