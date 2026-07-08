import { Play, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Snehil Jhawar',
    role: 'OSC Member',
    quote: "Frosh was the turning point of my college life. It's where I found my first friends, my mentors, and memories that will last a lifetime. Don't miss it!",
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
  },
  {
    name: 'Vanshaj Kaushik',
    role: 'OSC Member',
    quote: "The energy during Frosh is unmatched. From late-night practices to that final performance, every moment taught me something new about teamwork and leadership.",
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
  },
  {
    name: 'Nandini',
    role: 'OSC Member',
    quote: "I came to Thapar knowing no one. After Frosh, I left with a family. The orientation isn't just an event—it's the beginning of your story here.",
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
  },
];

export default function Afsana() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <h1 className="section-title">
            <span>Afsana</span> - Our Story
          </h1>
          <p className="text-gray-400 text-center max-w-2xl mx-auto -mt-6 mb-12">
            Witness the magic of Frosh through the years. A journey of friendship,
            growth, and unforgettable moments.
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-dark-200 border border-dark-300 group cursor-pointer">
            <img
              src="https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Frosh Video Thumbnail"
              className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-accent/30">
                <Play className="w-8 h-8 text-dark ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <h3 className="text-xl font-semibold text-white">Frosh 2025 Aftermovie</h3>
              <p className="text-gray-400 text-sm">Relive the memories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-dark-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-4">
            Words by Our <span>OSC</span>
          </h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
            Hear from the Orientation Steering Committee members who made it all possible.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((person, index) => (
              <div
                key={index}
                className="card p-6 card-glow hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <Quote className="w-8 h-8 text-accent/30 mb-4" />
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{person.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                  />
                  <div>
                    <h4 className="font-semibold text-white">{person.name}</h4>
                    <p className="text-accent text-sm">{person.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Years Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">
            Legacy of <span>Frosh</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['2022', '2023', '2024', '2025'].map((year) => (
              <div
                key={year}
                className="card overflow-hidden group cursor-pointer"
              >
                <div className="aspect-square relative">
                  <img
                    src={`https://images.pexels.com/photos/${
                      year === '2022' ? '110839' : year === '2023' ? '111403' : year === '2024' ? '1115680' : '1438072'
                    }/pexels-photo-${
                      year === '2022' ? '110839' : year === '2023' ? '111403' : year === '2024' ? '1115680' : '1438072'
                    }.jpeg?auto=compress&cs=tinysrgb&w=400`}
                    alt={`Frosh ${year}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-accent font-bold text-lg">FROSH {year}</p>
                    <p className="text-gray-400 text-xs">View Gallery</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
