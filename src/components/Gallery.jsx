import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Gallery = () => {
  const [imageStatus, setImageStatus] = useState({});
  const [loading, setLoading] = useState(true);

  // Image data with fallback options
  const images = [
    { 
      src: 'independence-day.jpg', 
      fallback: 'pak-flag.png',
      alt: 'Independence Day Celebration' 
    },
    { 
      src: 'quaid-e-azam.jpeg', 
      fallback: 'flag-icon.png',
      alt: 'Quaid-e-Azam Muhammad Ali Jinnah' 
    },
    { 
      src: 'badshahi-mosque.jpg', 
      fallback: 'pakistan-map.png',
      alt: 'Badshahi Mosque Lahore' 
    },
    { 
      src: 'k2.jpeg', 
      fallback: 'northern-areas.jpeg',
      alt: 'K2 Mountain' 
    },
    { 
      src: 'cultural-dance.jpg', 
      fallback: 'karachi-city.jpg',
      alt: 'Traditional Pakistani Dance' 
    },
    { 
      src: 'food.jpg', 
      fallback: null,
      alt: 'Pakistani Cuisine' 
    },
    { 
      src: 'cricket.jpg', 
      fallback: null,
      alt: 'Pakistan Cricket Team' 
    },
    { 
      src: 'northern-areas.jpeg', 
      fallback: 'k2.jpeg',
      alt: 'Northern Areas of Pakistan' 
    },
    { 
      src: 'karachi-city.jpg', 
      fallback: 'badshahi-mosque.jpg',
      alt: 'Karachi City' 
    },
  ];

  // Preload images with timeout
  useEffect(() => {
    const loadImages = async () => {
      const timeoutDuration = 3000; // 3 seconds timeout per image
      const loadPromises = images.map(image => {
        return new Promise(async (resolve) => {
          const timer = setTimeout(() => {
            resolve({ 
              src: image.src, 
              status: 'timeout',
              fallback: image.fallback 
            });
          }, timeoutDuration);

          try {
            const img = new Image();
            img.src = `/${image.src}`;
            await img.decode();
            clearTimeout(timer);
            resolve({ 
              src: image.src, 
              status: 'loaded',
              fallback: null 
            });
          } catch (error) {
            clearTimeout(timer);
            resolve({ 
              src: image.src, 
              status: 'error',
              fallback: image.fallback 
            });
          }
        });
      });

      const results = await Promise.all(loadPromises);
      const statusMap = results.reduce((acc, result) => {
        acc[result.src] = result;
        return acc;
      }, {});

      setImageStatus(statusMap);
      setLoading(false);
    };

    loadImages();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block rounded-full h-12 w-12 border-t-4 border-b-4 border-green-600"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-4 text-gray-600"
          >
            Loading beautiful images of Pakistan...
          </motion.p>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Beautiful Pakistan
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => {
            const status = imageStatus[image.src]?.status || 'error';
            const fallback = imageStatus[image.src]?.fallback;

            return (
              <motion.div
                key={`${image.src}-${index}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                whileHover={{ scale: 1.03 }}
                className="overflow-hidden rounded-xl shadow-lg relative h-64 bg-gray-100"
              >
                {/* Main Image or Fallback */}
                {status === 'loaded' ? (
                  <motion.img 
                    src={`/${image.src}`}
                    alt={image.alt}
                    loading="lazy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                  />
                ) : fallback ? (
                  <motion.img 
                    src={`/${fallback}`}
                    alt={`Fallback: ${image.alt}`}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80"
                    whileHover={{ scale: 1.05 }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-green-50 to-gray-100 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="text-center p-4"
                    >
                      <span className="text-4xl">🏞️</span>
                      <p className="mt-2 text-gray-500 text-sm">{image.alt}</p>
                    </motion.div>
                  </div>
                )}

                {/* Image Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-green-950 bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center"
                >
                  <motion.p
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    className="text-white font-medium text-center px-4"
                  >
                    {image.alt}
                  </motion.p>
                </motion.div>

                {/* Status Indicator */}
                {status !== 'loaded' && (
                  <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                    {status === 'timeout' ? 'Loading...' : 'Image'}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="#"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 10px 15px -3px rgba(21, 128, 61, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg"
          >
            Explore More of Pakistan
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;