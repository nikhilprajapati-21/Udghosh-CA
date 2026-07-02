import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: "Who is eligible to become a Campus Ambassador?",
    answer: "Any currently enrolled college or university student with strong communication skills, an active social media presence, and a passion for Udghosh is welcome to apply."
  },
  {
    question: "How can I apply for the Campus Ambassador Program?",
    answer: "You can apply by registering through our official website. Just fill in your details and you're good to go!"
  },
  {
    question: "What responsibilities does a Campus Ambassador have?",
    answer: "As a Campus Ambassador, you'll promote Udghosh, organize campus events, gather feedback, create engaging content, and help grow our student community."
  },
  {
    question: "How long does the Campus Ambassador Program last?",
    answer: "The program usually runs for 6 months, with the option to extend based on your performance and interest."
  },
  {
    question: "What if I’m unable to fulfill my responsibilities?",
    answer: "We understand that academics come first. If you face any difficulties, reach out to our team — we’ll try to make suitable arrangements or offer flexible alternatives."
  },
  {
    question: "How do I know if I’ve been selected?",
    answer: "Once you register on our portal, you can immediately start completing tasks and officially become part of the Udghosh Outreach Team."
  },
  {
    question: "What kind of events am I expected to organize?",
    answer: "You might organize a variety of events such as workshops, seminars, webinars, social campaigns, or creative campus promotions—tailored to your college environment."
  },
  {
    question: "What benefits do Campus Ambassadors receive?",
    answer: "You'll gain professional development, mentorship, certificates, exclusive perks like merchandise or gift cards, and the chance to network with students across India."
  },
  {
    question: "How does the point system work?",
    answer: "We use an 'Engagement Tokens' system that rewards you for activities like event management, social media outreach, and content creation. Your points determine your rankings and incentives."
  },
  {
    question: "How can I track my progress and points?",
    answer: "A personalized dashboard and leaderboard on our website keep you updated with your tasks, progress, and earned points in real-time."
  }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section 
      className="relative py-24 bg-transparent overflow-hidden" 
      id="faq"
    >

      {/* Background celestial visual accents */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Scattered ambient stars effect */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Title block matching reference image layout */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            Frequently Asked Questions
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Find answers to the most commonly asked questions below.
          </p>
        </div>

        {/* Collapsible FAQ list with sliding scroll animation from left/right */}
        <div className="space-y-4 md:space-y-5" id="faq-accordion">
          {FAQ_DATA.map((faq, i) => {
            const isOpen = activeIndex === i;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -70 : 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  type: 'spring', 
                  stiffness: 80, 
                  damping: 15,
                  delay: (i % 3) * 0.08 
                }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-cyan-500 bg-blue-950/80 shadow-[0_0_25px_rgba(6,182,212,0.25)]' 
                    : 'border-blue-950 bg-blue-950/40 hover:border-cyan-500/30 hover:bg-blue-950/60'
                }`}
              >
                {/* Expandable Question Trigger */}
                <button
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 md:p-7 text-left outline-none cursor-pointer group"
                  aria-expanded={isOpen}
                  id={`faq-btn-${i}`}
                >
                  <span className={`font-sans text-sm md:text-base font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-400 ${
                    isOpen ? 'text-cyan-300' : ''
                  }`}>
                    {faq.question}
                  </span>
                  
                  <div className={`p-1 rounded-full border transition-all duration-300 ${
                    isOpen 
                      ? 'border-cyan-400/30 bg-cyan-500/10 text-cyan-400 rotate-180' 
                      : 'border-white/10 bg-white/5 text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-500/30'
                  }`}>
                    <ChevronDown className="h-5 w-5 stroke-[2]" />
                  </div>
                </button>

                {/* Animated Dropdown Answer Details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-7 md:px-7 md:pb-8 pt-0 font-sans text-xs md:text-sm text-gray-300 leading-relaxed font-light border-t border-cyan-500/15">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
