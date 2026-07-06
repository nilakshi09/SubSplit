import { motion } from 'framer-motion';

export default function EmotionalAnchor() {
  const mainWords = ['Nobody', 'should', 'feel', 'awkward', 'asking', 'a', 'friend', 'for', '$3.50.'];
  const subWords = ['SubSplit', 'makes', 'it', 'automatic,', 'so', 'the', 'friendship', 'stays', 'easy.'];

  return (
    <motion.section
      animate={{ backgroundColor: ['#1a2332', '#2D3748', '#1a2332'] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(to bottom right, #1a2332, #2D3748, #1e3a2e)' }}
    >
      <motion.div
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 40, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 left-[15%] w-32 h-32 rounded-full bg-mint/10 blur-xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -50, 20, 0], y: [0, 40, -20, 0], scale: [1, 0.8, 1.3, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 right-[20%] w-40 h-40 rounded-full bg-mint/10 blur-xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, 30, -40, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[40%] right-[10%] w-20 h-20 rounded-full bg-mint/15 blur-lg pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -30, 30, 0], y: [0, -40, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-[25%] w-24 h-24 rounded-full bg-mint/10 blur-lg pointer-events-none"
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.h2
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.05 },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 heading-hover"
        >
          {mainWords.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 15 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="inline-block mr-[0.25em] last:mr-0"
            >
              {word === '$3.50.' ? (
                <>{word.slice(0, -1)}<span className="text-[#4ADE80]">.</span></>
              ) : word}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.04, delayChildren: 0.6 },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="text-mint text-base font-medium"
        >
          {subWords.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
              }}
              className="inline-block mr-[0.25em] last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </motion.section>
  );
}
