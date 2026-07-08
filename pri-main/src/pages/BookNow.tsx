import { Star, Clock, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function BookNow() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set target date to August 1, 2026 (example registration opening)
    const targetDate = new Date('2026-08-01T00:00:00');

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            <Star
              className={`w-${Math.floor(Math.random() * 3) + 1} h-${Math.floor(Math.random() * 3) + 1} ${
                Math.random() > 0.7 ? 'text-accent' : 'text-white'
              }`}
              style={{
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          </div>
        ))}
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-dark to-dark" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl">
        {/* Large Star */}
        <div className="animate-float mb-8">
          <Star className="w-20 h-20 text-accent mx-auto" fill="currentColor" />
        </div>

        {/* Coming Soon Text */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4">
          Coming <span className="text-gradient">Soon</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-2">
          Registrations Open Shortly
        </p>
        <p className="text-gray-400 mb-12">
          Stay tuned for the ultimate freshers' experience
        </p>

        {/* Countdown Timer */}
        <div className="flex justify-center gap-4 md:gap-6 mb-12">
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 md:w-24 h-20 md:h-28 bg-dark-200 rounded-xl border border-dark-300 flex items-center justify-center mb-2 animate-pulse-glow">
                <span className="text-3xl md:text-5xl font-bold text-accent">
                  {String(item.value).padStart(2, '0')}
                </span>
              </div>
              <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link to="/" className="btn-secondary">
            Back to Home
          </Link>
          <button className="btn-primary flex items-center justify-center gap-2">
            <Bell className="w-5 h-5" />
            Notify Me
          </button>
        </div>

        {/* Decorative Text */}
        <div className="flex items-center justify-center gap-3 text-gray-500">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-dark-300" />
          <Clock className="w-4 h-4" />
          <span className="text-sm">Registration opens August 2026</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-dark-300" />
        </div>
      </div>

      {/* Bottom Stars */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 opacity-50">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 text-accent" fill="currentColor" />
        ))}
      </div>
    </div>
  );
}
