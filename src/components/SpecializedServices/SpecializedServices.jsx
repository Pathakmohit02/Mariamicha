import React from 'react';
import './SpecializedServices.css';

// Placeholder icons - you would replace these with actual SVG or icon components
const DivorceIcon = () => <div className="service-icon">💔</div>;
const SmokingCessationIcon = () => <div className="service-icon">🚭</div>;
const WeightLossIcon = () => <div className="service-icon">⚖️</div>;

const specializedServicesData = [
  {
    icon: DivorceIcon,
    title: 'Divorce',
    description: 'Divorce can be challenging and life changing but it does not need to be traumatising for you, your partner or your children. Though understanding and respecting the needs of all parties involved we can reach a viable solution that will remove some of the stress involved. In some cases, divorce can even be avoided altogether and partners can grow emotionally closer',
    backgroundColor: '#5bc0de',
  },
  {
    icon: SmokingCessationIcon,
    title: 'Smoking Cessation',
    description: 'Quitting smoking can be incredibly difficult, it often feels impossible, insurmountable and extremely frustrating, which can lead to stress which can lead back to somking to alleviate the stress. However, hypnotherapy is proven to help you quit smoking in 3-5 sessions via achieving a relaxed altered consciousness. It is a pleasant and effortless and enjoyable experiences',
    backgroundColor: '#428bca',
  },
  {
    icon: WeightLossIcon,
    title: 'Weight Loss',
    description: 'Weight loss is a mental and emotional process. The main reason people fail to lose weight is the negative self-image as well as the internal pain that they are trying to sooth through emotional eating. You can end this vicious cycle of losing weight and putting it back on again by working through the emotional imbalance that drives you to comfort, or reward yourself with food',
    backgroundColor: '#5bc0de',
  },
];

const SpecializedServices = () => {
  return (
    <section className="specialized-services-section">
      <div className="specialized-services-grid">
        {specializedServicesData.map((service, index) => (
          <div className="specialized-service-card" key={index} style={{ backgroundColor: service.backgroundColor }}>
            <service.icon />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecializedServices;
