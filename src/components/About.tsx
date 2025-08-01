import React from 'react';
import { Award, Users, Palette } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, number: '15+', label: 'Years Experience' },
    { icon: Users, number: '500+', label: 'Happy Clients' },
    { icon: Palette, number: '1000+', label: 'Designs Created' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              About
              <span className="block font-bold">ATELIER</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in 2008, Atelier represents the pinnacle of haute couture craftsmanship. 
              Our studio combines traditional French tailoring techniques with contemporary 
              design philosophy to create timeless pieces that celebrate individuality.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every garment tells a story, crafted with meticulous attention to detail 
              and an unwavering commitment to excellence. From red carpet events to 
              intimate celebrations, we create fashion that transcends trends.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Fashion Studio" 
                className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-900 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">2008</div>
                <div className="text-sm">EST.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;