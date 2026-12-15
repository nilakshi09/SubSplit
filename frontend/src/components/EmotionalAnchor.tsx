import { motion } from 'framer-motion';

export default function EmotionalAnchor() {
  const mainWords = ['Nobody', 'should', 'feel', 'awkward', 'asking', 'a', 'friend', 'for', '$3.50.'];

  return (
    <section className="px-6 py-10">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] px-6 py-20 text-center md:py-24"
        style={{ background: 'linear-gradient(140deg, #18212f 0%, #2D3748 50%, #1b3a2c 100%)' }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(at 15% 20%, rgba(74,222,128,0.18) 0px, transparent 45%), radial-gradient(at 85% 80%, rgba(74,222,128,0.14) 0px, transparent 45%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-6 inline-block text-5xl leading-none text-[#4ADE80]/60">“</span>
          <motion.h2
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="mb-6 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl"
          >
            {mainWords.map((word, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
                className={`mr-[0.25em] inline-block last:mr-0 ${word === '$3.50.' ? 'text-[#4ADE80]' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-base font-medium text-white/60 md:text-lg"
          >
            SubSplit makes it automatic, so the <span className="text-[#86EFAC]">friendship stays easy.</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
