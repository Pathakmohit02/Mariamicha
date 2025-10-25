import React from 'react';
import './Hero.css';
import heroImage from '../../../public/hero.png';
import BlurText from '../BlurText/BlurText';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <BlurText text="Maria Micha’s Counseling Center" className="hero-h1" />
        <BlurText text="Life Transforming Counseling" className="hero-h2" delay={400} />
        <BlurText text="Enabling and Empowering Psychotherapy & Hypnotherapy" className="hero-h3" delay={600} />
        <button className="learn-more-button">Learn More</button>
      </div>
      <div className="hero-image-container">
        <img src={heroImage} alt="Maria Micha" className="hero-image" />
      </div>
    </section>
  );
};

export default Hero;
