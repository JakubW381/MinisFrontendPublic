import Layout from "../layout/Layout";
import {React, useEffect} from "react";
const Head = (props) =>{
    useEffect(() => {
            const elements = document.querySelectorAll('.fade-in');
            
            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('visible');
                  observer.unobserve(entry.target);
                }
              });
            }, { threshold: 0.1 });
          
            elements.forEach(el => observer.observe(el));
          
            return () => observer.disconnect();
          }, []);
    return (
             <section id="head">
                <Layout />
                <section id="first">
                    <h1 className="fade-in">{props.head}</h1>
                    <p className="fade-in">{props.desc}</p>
                </section>
            </section>
    )
};export default Head;