import { useEffect, useRef } from "react";
import "./Experience.css"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const Experience = () => {
    const boxRef = useRef();

    useEffect(() => {
      gsap.from(boxRef.current, {
        y: 100,
        opacity: 0,
        duration: 2,
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top 40%",   // când elementul atinge 80% din viewport
          end: "top 90%",
          scrub: true         // animatia se leagă de scroll
        }
      });
    }, []);
    return (
        <section id="experience" className="section">
            <div className="experience-title">
              <h2>Experience</h2>
              <img src="gallery/experience.png"/>
            </div>
            
            <p>I have experience in data analysis, data visualization, and data storytelling. I have worked with a variety of data sources and have used a variety of tools to analyze and visualize data.</p>
            <div className="experience-workspace" ref={boxRef} >
                <div className="experience-workspace-el">
                    <h3>Concelex</h3>
                    <div className="elements">
                        <div className="elem">
                            <img src="gallery/play-icon.png"/>
                            <p>Data analysis to gain insights and make informed decisions</p>
                        </div>
                        <div className="elem">
                          <img src="gallery/play-icon.png"/>
                          <p>Reporting for company's management</p>
                        </div>
                        <div className="elem">
                          <img src="gallery/play-icon.png"/>
                          <p>CRM Operations on Onbase platform</p>
                        </div>
                       <div className="elem">
                        <img src="gallery/play-icon.png"/>
                         <p>Training for users</p>
                       </div>
                         
                    </div>
                </div>
                <div className="experience-workspace-el" ref={boxRef}>
                    <h3>Dendrio</h3>
                    <div className="elements">
                        <div className="elem">
                          <img src="gallery/play-icon.png" className/>
                           <p>Microsoft SQL Reports</p>
                        </div>
                       <div className="elem">
                         <img src="gallery/play-icon.png" className/>
                         <p>Document management - M-Files</p>
                       </div>
                      
                    </div>
                </div>
                <div className="experience-workspace-el" ref={boxRef}>
                    <h3>Seth Dynamics</h3>
                     <div className="elements">
                        <div className="elem">
                          <img src="gallery/play-icon.png" className/>
                          <p> Bulding websites</p>
                        </div>
                      <div className="elem">
                        <img src="gallery/play-icon.png"/>
                      <p>Building e-commerce websites</p>
                      </div>
                       
                     </div>
                </div>
            </div>
        </section>
    )
}
export default Experience;