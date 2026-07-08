import { Link } from 'react-router-dom';
import { ChevronDown, Sparkles } from 'lucide-react';
import Starfield from '../components/Starfield';
import Lightfall from '../components/lightfall';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Lightfall Background */}
      <div className="absolute inset-0 z-0">
        <Lightfall
          colors={['#A6C8FF', '#5227FF', '#FF9FFC']}
          backgroundColor="#0A0A0F"
          speed={0.3}
          streakCount={3}
          streakWidth={1.2}
          glow={1.5}
          density={0.8}
          zoom={4}
          backgroundGlow={0.3}
          opacity={0.7}
          mouseInteraction={true}
          mouseStrength={0.3}
          mouseRadius={1.5}
          mouseDampening={0.15}
        />
      </div>

      <Starfield />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/50 to-dark z-10" />
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent z-10" />

      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="animate-float flex flex-col items-center">
          {/* Logo - Bigger and Centered */}
          <div className="relative mb-6 flex flex-col items-center">
            {/* Glow effect behind logo */}
            <div className="absolute inset-0 blur-3xl bg-accent/30 scale-150 -z-10" />
            
            {/* Logo Image - Made bigger */}
            <img 
              src="/logo.png" 
              alt="FROSH 2026 Logo" 
              className="w-64 sm:w-80 md:w-96 lg:w-[450px] xl:w-[500px] h-auto"
            />
            
            {/* Decorative line */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent" />
              <div className="w-2 h-2 rounded-full bg-accent/80" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent" />
            </div>
          </div>

        
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 text-center max-w-2xl mt-6 mb-2 font-light">
          Your journey begins here
        </p>
        <p className="text-base md:text-lg text-gray-400 text-center max-w-xl mb-12">
          Welcome to Thapar Institute's official freshers' orientation.
          <br />
          <span className="text-accent">Discover. Connect. Belong.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/book-now" className="btn-primary flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Book Now
          </Link>
          <Link to="/afsana" className="btn-secondary">
            Learn More
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-20 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '3 Days',
                description: 'of unforgettable experiences',
                icon: '✨',
              },
              {
                title: '1000+',
                description: 'freshers joining the journey',
                icon: '🎓',
              },
              {
                title: '50+',
                description: 'events and activities planned',
                icon: '🎯',
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="card p-8 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-accent mb-2">{stat.title}</h3>
                <p className="text-gray-400">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="relative z-20 py-20 px-4 bg-dark-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title">
            What to <span>Expect</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Campus Tours',
                description: 'Explore every corner of our beautiful campus with expert guides.',
                emoji: '🏫',
              },
              {
                title: 'Ice Breakers',
                description: 'Meet your batchmates through fun activities and games.',
                emoji: '🤝',
              },
              {
                title: 'Cultural Night',
                description: 'Showcase your talents or enjoy amazing performances.',
                emoji: '🎭',
              },
              {
                title: 'Mentor Sessions',
                description: 'Connect with seniors who will guide you through your journey.',
                emoji: '💡',
              },
            ].map((item, index) => (
              <div key={index} className="card p-6 hover:border-accent/50 transition-all duration-300">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-20 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin Your <span className="text-gradient">Adventure</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Join thousands of freshers as we embark on this exciting journey together.
            Your college life starts here.
          </p>
          <Link to="/team" className="btn-primary inline-flex">
            Meet Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}