import React from 'react';
import './About.css';
import aboutImage from '../../../public/about.jpg'; // Assuming about.jpg is available

const About = () => {
  return (
    <section className="about-section">
      <h1 className="about-title">Welcome to Maria Micha's Counseling Center</h1>
      <div className="about-content">
        <div className="about-image-container">
          <img src={aboutImage} alt="Maria Micha" className="about-image" />
        </div>
        <div className="about-text-content">
          <p>
            If you find yourself in a self-defining and self-realization process, you have
            already made a step in the right direction. I thrive to help people change and
            realize their dreams and I look forward to assisting you.
          </p>
          <p>
            I am a psychologist, psychotherapist and hypnotherapist trained in the UK and
            USA. I am trained in Family therapy, Adlerian therapy, Systemic therapy and
            hypnotherapy. I utilize a blend of cognitive, behavioral, experiential and
            hypnotherapeutic treatment interventions. My therapeutic style is warm, compassionate, interactive,
            respectful and unconditionally accepting.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
