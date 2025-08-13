import { motion } from 'framer-motion';

const Timeline = () => {
  const milestones = [
    {
      year: '1947',
      title: 'Independence',
      description: 'Pakistan gains independence from British rule on 14 August, becoming the world\'s first Islamic republic.',
      icon: '🇵🇰',
    },
    {
      year: '1956',
      title: 'First Constitution',
      description: 'Pakistan adopts its first constitution, becoming an Islamic Republic.',
      icon: '📜',
    },
    {
      year: '1965',
      title: 'War with India',
      description: 'The Indo-Pakistani War of 1965 results in a ceasefire mediated by the USSR.',
      icon: '⚔️',
    },
    {
      year: '1971',
      title: 'Bangladesh Independence',
      description: 'East Pakistan becomes independent as Bangladesh after a civil war.',
      icon: '🌍',
    },
    {
      year: '1974',
      title: 'Nuclear Program',
      description: 'Pakistan begins its nuclear weapons program in response to India\'s nuclear test.',
      icon: '☢️',
    },
    {
      year: '1984',
      title: 'Hockey World Cup',
      description: 'Pakistan wins its third Hockey World Cup, cementing its dominance in the sport.',
      icon: '🏑',
    },
    {
      year: '1992',
      title: 'Cricket World Cup',
      description: 'Pakistan wins the Cricket World Cup under the captaincy of Imran Khan.',
      icon: '🏏',
    },
    {
      year: '2005',
      title: 'Earthquake Relief',
      description: 'Massive earthquake hits northern Pakistan, prompting international aid efforts.',
      icon: '🏚️',
    },
    {
      year: '2010',
      title: 'Constitutional Reforms',
      description: '18th Amendment passes, devolving presidential powers to parliament.',
      icon: '🏛️',
    },
    {
      year: '2020',
      title: 'COVID-19 Response',
      description: 'Pakistan implements smart lockdowns to combat the pandemic.',
      icon: '🦠',
    },
    {
      year: '2025',
      title: '78 Years of Progress',
      description: 'Pakistan celebrates 78 years of independence with continued development.',
      icon: '🎉',
    },
  ];

  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Pakistan's Historic Journey</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From independence in 1947 to modern achievements in 2025
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            transition={{ duration: 1.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-400 via-green-500 to-green-600"
          />

          <div className="space-y-16">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-6 h-6 rounded-full bg-green-600 border-4 border-white shadow-lg"
                  />
                </div>

                {/* Content container */}
                <div className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  {/* Year badge */}
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className={`md:absolute left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-1/2 z-20 
                      flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-xl border-4 border-green-500
                      mx-auto mb-4 md:mb-0`}
                  >
                    <div className="text-center">
                      <span className="block text-2xl">{item.icon}</span>
                      <span className="block text-lg font-bold text-green-700">{item.year}</span>
                    </div>
                  </motion.div>

                  {/* Content card */}
                  <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8'}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 relative overflow-hidden"
                    >
                      {/* Decorative element */}
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-400 to-green-600"></div>
                      
                      <h3 className="text-xl font-bold text-green-800 mb-2 flex items-center">
                        <span className="mr-2">{item.icon}</span>
                        {item.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{item.description}</p>
                      
                      {/* Mobile year indicator */}
                      <div className="md:hidden mt-3 text-sm font-medium text-green-600">
                        {item.year}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Final celebration element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-green-100 px-6 py-3  rounded-full">
              <span className="text-green-800 font-bold text-lg">78 Years of Glory & Progress</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;