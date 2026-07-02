import React from 'react';
import { Phone, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const CONTACTS = [
    {
      name: 'Rajavardhan',
      role: 'Head, Hospitality',
      phone: 'tel:+919876543210',
      linkedin: 'https://linkedin.com',
      email: 'mailto:rajavardhan@udghosh.org',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      name: 'Dharmendra',
      role: 'Head, Hospitality',
      phone: 'tel:+919988776655',
      linkedin: 'https://linkedin.com',
      email: 'mailto:dharmendra@udghosh.org',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300&h=300'
    }
  ];

  return (
    <section 
      className="relative py-24 md:py-32 bg-transparent overflow-hidden"
      id="contact"
    >
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Title matching the image layout */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            NEED HELP? WE GOT YOU!
          </h2>
          <p className="text-xs md:text-sm text-gray-400 max-w-md mx-auto mt-3 leading-relaxed">
            Reach out to our Head of Hospitality team for any queries or assistance.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {CONTACTS.map((c, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col items-center p-8 md:p-10 rounded-2xl md:rounded-3xl border border-purple-500/10 bg-slate-950/60 backdrop-blur-md hover:border-purple-500/30 hover:shadow-[0_0_35px_rgba(168,85,247,0.15)] transition-all duration-300 relative text-center"
              id={`contact-card-${idx}`}
            >
              {/* Profile Photo Area with glowing circle border */}
              <div className="relative">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-purple-500/40 p-1 bg-black relative">
                  <img 
                    src={c.image} 
                    alt={c.name}
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Outer pulsing ring */}
                <div className="absolute -inset-1.5 rounded-full border border-purple-500/20 animate-pulse pointer-events-none" />
              </div>

              {/* Text Information */}
              <div className="mt-6 space-y-1">
                <h3 className="font-sans text-xl md:text-2xl font-bold text-white tracking-tight">
                  {c.name}
                </h3>
                <p className="text-xs md:text-sm text-gray-400 font-medium">
                  {c.role}
                </p>
              </div>

              {/* Action Icons Panel */}
              <div className="flex justify-center items-center gap-6 mt-6">
                <a 
                  href={c.phone}
                  className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/35 hover:bg-cyan-500/10 transition-all duration-200 active:scale-90"
                  title="Call"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a 
                  href={c.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/35 hover:bg-cyan-500/10 transition-all duration-200 active:scale-90"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href={c.email}
                  className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/35 hover:bg-cyan-500/10 transition-all duration-200 active:scale-90"
                  title="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              {/* Subtle top-corner micro cyber accent */}
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-purple-500/20" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-purple-500/20" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
