import React from 'react';
import { Scissors, Crown, Shirt, Gem } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Crown,
      title: 'Haute Couture',
      description: 'Bespoke garments crafted entirely by hand with the finest materials and exceptional attention to detail.',
      features: ['Personal consultation', '3-5 fittings', 'Luxury fabrics', 'Hand-finished details']
    },
    {
      icon: Shirt,
      title: 'Ready-to-Wear',
      description: 'Premium collections that blend contemporary style with timeless elegance for everyday luxury.',
      features: ['Seasonal collections', 'Premium materials', 'Perfect fit', 'Limited editions']
    },
    {
      icon: Scissors,
      title: 'Tailoring',
      description: 'Expert alterations and custom tailoring services to ensure the perfect fit for every client.',
      features: ['Professional alterations', 'Custom fitting', 'Quick turnaround', 'Precision craftsmanship']
    },
    {
      icon: Gem,
      title: 'Styling',
      description: 'Personal styling consultations to create looks that reflect your unique personality and lifestyle.',
      features: ['Style consultation', 'Wardrobe planning', 'Event styling', 'Personal shopping']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Our
            <span className="block font-bold">SERVICES</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From concept to creation, we offer comprehensive fashion services 
            tailored to your unique style and requirements.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-800 p-8 rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white text-gray-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon size={28} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="bg-white text-gray-900 px-8 py-3 text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
            BOOK CONSULTATION
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;