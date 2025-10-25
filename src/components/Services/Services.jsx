import React from 'react';
import './Services.css';

// Placeholder icons - you would replace these with actual SVG or icon components
const DepressionIcon = () => <div className="service-icon">🧠</div>;
const MarriageIcon = () => <div className="service-icon">❤️</div>;
const AbuseIcon = () => <div className="service-icon">🤝</div>;
const AnxietyIcon = () => <div className="service-icon">⚡</div>;
const CorporateIcon = () => <div className="service-icon">🏢</div>;
const AngerIcon = () => <div className="service-icon">😡</div>;
const StressIcon = () => <div className="service-icon">🧘</div>;
const LifeCoachIcon = () => <div className="service-icon">🌟</div>;

const servicesData = [
  {
    icon: DepressionIcon,
    title: 'DEPRESSION',
    description: 'Depression is a clinical condition that alters the mood and the life experience of the affected individual. It is a lot more common than we think. It can be lethal if untreated in the event the individual becomes suicidal.',
  },
  {
    icon: MarriageIcon,
    title: 'MARRIAGE COUNSELING',
    description: 'Relationships can be challenging as we need to balance, intertwine, and respect our needs, desires, and obligations with our partners. Separation, or divorce is not always the best solution and counseling can help you realise that relationship challenges are a golden opportunity for personal growth. You can grow closer together again',
  },
  {
    icon: AbuseIcon,
    title: 'ABUSE',
    description: 'Abuse of any type, be it sexual, physical or mental is traumatic and affects all realms of our lives. It often leads to isolation, loneliness, anhedonia, and depression. Ignoring the pain is not a viable solution. Processing the pain until it no longer has a hold on you is the right answer.',
  },
  {
    icon: AnxietyIcon,
    title: 'ANXIETY',
    description: 'Anxiety can make life unbearable. The affected individual gradually feels fearful and apprehensive even about minuscule tasks in life. This is an erroneous perception; a malfunction in your thought processing. I can help you release anxiety and alter the intense fears ingrained in your unconscious mind.',
  },
  {
    icon: CorporateIcon,
    title: 'CORPORATE TRAINING',
    description: 'Are you feeling burnt out and uninspired at work? Are you feeling that you have no energy to face the next day at work? If the answer is Yes, I can help you Change your Mind.... And Create New Results... A new Future.',
  },
  {
    icon: AngerIcon,
    title: 'ANGER MANAGEMENT',
    description: 'Anger is commonly considered to be easily managed through self-control. This is an erroneous assumption. Anger is the result of immense pain. The angry individual needs to identify and work through the pain in order to move away from anger. I can help you realize the roots of your pain which when processed will no longer lead to anger.',
  },
  {
    icon: StressIcon,
    title: 'STRESS MANAGEMENT',
    description: 'Low energy? Headaches? Insomnia? Can\'t relax? Low self-esteem? Inability to focus? These are just a few symptoms of stress. It can affect all aspects of your life including your behavior, emotions, physical, mental and thinking ability. Symptoms can be vague, hard to put your finger on and can be similar to those caused by medical conditions so it is very important to address them in a timely manner. Short term stress is not something to be concerned about. Chronic /',
  },
  {
    icon: LifeCoachIcon,
    title: 'LIFE COACHING',
    description: 'Are you feeling lost, directionless, or in need for a change in your life? I can help you redefine what drives you, what gets you out of bed in the morning with a smile on your face, and what gives purpose in your life. We all need to redefine our lives as we move through various developmental stages and our needs and desires change.',
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <h2 className="services-title">Some of the services I provide</h2>
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <service.icon />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
