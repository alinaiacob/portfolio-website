import React from "react";
import "./Skills.css"
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (
        <section id="skills" className="section">
            <h2>Skills</h2>
            <div className="skills-content">
             <p>I work at the intersection of data, automation, and clarity. My focus is turning raw information into insights people can actually use — and systems they can actually understand. </p>
             <p>I also I have experience in documenting processes and procedures, from analysis to implementation.</p>
             <div className="skills-list">
                <div className="skills-component">
                    <div className="skills-comp-title">
                     <h3>Data Analysis </h3>
                     <img src="gallery/filter.png"/>
                    </div>
                
                    <p>I analyze, structure, and visualize data to support informed decision-making, using a mix of business-oriented and technical tools.</p>
                    <div className="skills-category">
                    
                     <motion.div className="skill"
                    
                    
                   >
                        <h4>Excel </h4>
                        <p>I use Excel as an analysis tool, not just a spreadsheet.</p>
                        <ul>
                            <li>Data preprocessing and cleaning</li>
                            <li>Pivot tables, calculated fields, and advanced formulas</li>
                            <li>Clear, business-friendly charts and summaries</li>
                        </ul>
                    </motion.div>
                    
                   
                    <motion.div className="skill">
                        <h4>Python</h4>
                        <p>I use Python to automate analysis and go beyond what spreadsheets can handle.</p>
                        <ul>
                            <li>Data manipulation with pandas and numpy</li>
                            <li>Data visualization with matplotlib and seaborn</li>
                            <li>Rapid development of interactive data apps using Streamlit</li>
                            <li>Backend APIs for data services built with FastAPI</li>
                        </ul>
                       
                    </motion.div>
                    <motion.div className="skill">
                        <h4>SQL</h4>
                        <p>I work comfortably with relational databases and reporting tools.</p>
                       <li>Writing complex SQL queries for data extraction and analysis</li>
                       <li>Experience with CTEs, stored procedures, and functions</li>
                       <li>Building reports using Microsoft SQL Server Reporting Services (SSRS)</li>
                    </motion.div>
                    </div>
                </div>
                <div className="skills-component">
                    <div className="skills-comp-title">
                     <h3>CRM Operations & Process Design</h3>
                     <img src="gallery/process.png"/>
                    </div>
              
                    <p>I have hands-on experience working with CRM platforms in real operational environments.</p>
                 
                    <ul>
                        <li>Managing and supporting CRM usage</li>
                        <li>Documenting user workflows and operational procedures</li>
                        <li>Participating in end-to-end development of internal modules</li>
                        <li>Training users and translating technical features into practical usage</li>
                  </ul>
                   
                </div>
             </div>
            </div>
          
        
        </section>
    )
}
export default Skills;