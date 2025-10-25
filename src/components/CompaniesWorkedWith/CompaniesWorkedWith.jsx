import React from 'react';
import './CompaniesWorkedWith.css';
import LogoLoop from '../LogoLoop/LogoLoop'; // Corrected path to the LogoLoop component

import paypalLogo from '../../../public/pay.png';
import grabLogo from '../../../public/grab.png';
import nusLogo from '../../../public/NUS.png';
import appleLogo from '../../../public/apple.svg';

import ticonLogo from '../../../public/ticon.png';
import pgLogo from '../../../public/pg.png';
import microLogo from '../../../public/micro.png';

const logos = [
  { src: paypalLogo, alt: 'PayPal', width: 100, height: 28 },
  { src: grabLogo, alt: 'Grab', width: 70, height: 28 },
  { src: nusLogo, alt: 'National University of Singapore', width: 90, height: 28 },
  { src: appleLogo, alt: 'Apple', width: 30, height: 28 },
  { src: ticonLogo, alt: 'Ticon', width: 80, height: 28 },
  { src: pgLogo, alt: 'PG', width: 60, height: 28 },
  { src: microLogo, alt: 'Microsoft', width: 90, height: 28 },
];

const CompaniesWorkedWith = () => {
  return (
    <section className="companies-section">
      <h2 className="companies-title">Companies whose employees I have worked with</h2>
      <LogoLoop logos={logos} speed={50} fadeOut={true} fadeOutColor="#28424a" logoHeight={40} gap={80} />
    </section>
  );
};

export default CompaniesWorkedWith;
