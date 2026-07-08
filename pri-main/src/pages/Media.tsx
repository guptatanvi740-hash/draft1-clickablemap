import { useState } from 'react';
import { X, ZoomIn, Camera, Filter } from 'lucide-react';

const images = [
  { id: 1, src: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'cultural', title: 'Cultural Night 2024' },
  { id: 2, src: 'https://images.pexels.com/photos/110839/pexels-photo-110839.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'events', title: 'Opening Ceremony' },
  { id: 3, src: 'https://images.pexels.com/photos/111403/pexels-photo-111403.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'workshops', title: 'Team Building' },
  { id: 4, src: 'https://images.pexels.com/photos/1115680/pexels-photo-1115680.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'cultural', title: 'Dance Performance' },
  { id: 5, src: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'events', title: 'Freshers Party' },
  { id: 6, src: 'https://images.pexels.com/photos/1674921/pexels-photo-1674921.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'workshops', title: 'Workshop Session' },
  { id: 7, src: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'events', title: 'Team Photo' },
  { id: 8, src: 'https://images.pexels.com/photos/1547388/pexels-photo-1547388.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'cultural', title: 'Stage Setup' },
  { id: 9, src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'events', title: 'Campus Tour' },
  { id: 10, src: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'workshops', title: 'Mentor Session' },
  { id: 11, src: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'cultural', title: 'Music Night' },
  { id: 12, src: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'events', title: 'Closing Ceremony' },
];

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'events', label: 'Events' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'workshops', label: 'Workshops' },
];

export default function Media() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter((img) => img.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <h1 className="section-title">
            <span>Gallery</span> & Media
          </h1>
          <p className="text-gray-400 text-center max-w-2xl mx-auto -mt-6">
            Relive the moments from previous Frosh editions. A collection of memories
            that define our journey.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-accent text-dark shadow-lg shadow-accent/30'
                    : 'bg-dark-200 text-gray-300 hover:bg-dark-300 hover:text-white border border-dark-300'
                }`}
              >
                {cat.id === 'all' && <Filter className="w-4 h-4" />}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="relative aspect-square cursor-pointer group overflow-hidden rounded-xl"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-accent/80 flex items-center justify-center">
                    <ZoomIn className="w-6 h-6 text-dark" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-sm">{image.title}</p>
                  <p className="text-gray-400 text-xs capitalize">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-dark-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <Camera className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-4xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm">Photos Captured</p>
            </div>
            <div className="text-center">
              <Camera className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-4xl font-bold text-white">50+</p>
              <p className="text-gray-400 text-sm">Events Covered</p>
            </div>
            <div className="text-center">
              <Camera className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-4xl font-bold text-white">5</p>
              <p className="text-gray-400 text-sm">Years of Memories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/95 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-gray-300 hover:text-white hover:border-accent transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src.replace('w=800', 'w=1600')}
              alt={selectedImage.title}
              className="max-w-full max-h-[85vh] object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark via-dark/80 to-transparent">
              <h3 className="text-xl font-semibold text-white">{selectedImage.title}</h3>
              <p className="text-accent text-sm capitalize">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
