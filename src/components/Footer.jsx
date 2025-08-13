import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="bg-green-800 text-white py-12"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 mb-6 md:mb-0"
          >
            <img src="/flag-icon.png" alt="Flag" className="h-12 w-12" />
            <div>
              <h3 className="text-xl font-bold">Pakistan Zindabad</h3>
              <p className="text-green-200">78 Years of Independence</p>
            </div>
          </motion.div>

          <div className="flex space-x-6 mb-6 md:mb-0">
            {['🇵🇰', '🎉', '🕌', '🏔️', '🏏'].map((emoji, index) => (
              <motion.span
                key={index}
                className="text-2xl"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.3
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center md:text-right"
          >
            <p className="text-green-200 mb-2">14 August 1947 - 2025</p>
            <p className="font-medium">Celebrating 78 Years of Freedom</p>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-green-700 mt-8 pt-8 text-center text-green-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>Made with Ayesha❤️ for Pakistan | Happy Independence Day!</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;