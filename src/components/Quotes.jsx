import { motion } from 'framer-motion';
import { useState } from 'react';

const Quotes = () => {
  const quotes = [
    {
      text: "There is no power on Earth that can undo Pakistan.",
      author: "Quaid-e-Azam Muhammad Ali Jinnah",
    },
    {
      text: "Pakistan is proud of its youth, particularly the students, who have always been in the forefront in the hour of trial and need.",
      author: "Quaid-e-Azam Muhammad Ali Jinnah",
    },
    {
      text: "The story of Pakistan, its struggle and its achievement, is the very story of great human ideals, struggling to survive in the face of great odds and difficulties.",
      author: "Allama Iqbal",
    },
    {
      text: "Pakistan not only means freedom and independence but the Muslim Ideology which has to be preserved, which has come to us as a precious gift and treasure.",
      author: "Quaid-e-Azam Muhammad Ali Jinnah",
    },
    {
      text: "Nations are born in the hearts of poets, they prosper and die in the hands of politicians.",
      author: "Allama Iqbal",
    },
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length);
  };

  const prevQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <section id="quotes" className="py-20 bg-green-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Inspirational Quotes</h2>
          <div className="w-20 h-1 bg-green-600 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentQuote}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-lg shadow-lg relative"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-green-600 rounded-t-lg"></div>
            <div className="text-center">
              <motion.blockquote 
                className="text-2xl md:text-3xl font-medium text-gray-800 mb-6"
                whileHover={{ scale: 1.01 }}
              >
                "{quotes[currentQuote].text}"
              </motion.blockquote>
              <motion.p 
                className="text-lg text-green-700 font-semibold"
                whileHover={{ scale: 1.05 }}
              >
                - {quotes[currentQuote].author}
              </motion.p>
            </div>

            <div className="flex justify-between mt-8">
              <motion.button
                onClick={prevQuote}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full bg-green-100 text-green-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                onClick={nextQuote}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full bg-green-100 text-green-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Quotes;