import { motion } from 'framer-motion';

const Celebration = () => {
  const events = [
    {
      title: "Flag Hoisting",
      description: "Join the national flag hoisting ceremony at dawn.",
      icon: "🇵🇰",
    },
    {
      title: "Cultural Shows",
      description: "Experience traditional dances and music performances.",
      icon: "💃",
    },
    {
      title: "Fireworks",
      description: "Spectacular fireworks display in major cities.",
      icon: "🎆",
    },
    {
      title: "Food Festival",
      description: "Taste delicious Pakistani cuisine from all regions.",
      icon: "🍛",
    },
  ];

  return (
    <section id="celebrate" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Celebration Events</h2>
          <div className="w-20 h-1 bg-green-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-green-50 rounded-xl p-6 shadow-md text-center"
            >
              <motion.div 
                className="text-4xl mb-4"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                {event.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-green-700 mb-2">{event.title}</h3>
              <p className="text-gray-700">{event.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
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
            Join Celebrations
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Celebration;