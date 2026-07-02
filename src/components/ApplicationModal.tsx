import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, GraduationCap, Mail, User, BookOpen } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplicationModal({ isOpen, onClose }: ApplicationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    university: '',
    year: 'Sophomore',
    motivation: '',
    interest: 'Community & Events'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      university: '',
      year: 'Sophomore',
      motivation: '',
      interest: 'Community & Events'
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            id="backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-xl overflow-hidden rounded-none border border-blue-500/20 bg-black p-6 md:p-8 shadow-2xl shadow-blue-500/5"
            id="modal-container"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/50 hover:text-blue-400 transition-colors"
              aria-label="Close modal"
              id="close-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" id="app-form">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-blue-400 border border-blue-500/30 bg-blue-500/5 px-3 py-1 w-fit rounded-none">
                    <span className="text-[10px] uppercase tracking-wider font-mono font-bold">Join the Cohort</span>
                  </div>
                  <h2 className="font-display text-2xl font-black text-white uppercase tracking-tight">
                    Campus Ambassador Application
                  </h2>
                  <p className="text-xs text-white/50 font-light">
                    Fill out the form below. Our team reviews applications on a rolling basis.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-400/50">
                        <User className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Alex Chen"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-none border border-blue-500/20 bg-black py-2.5 pl-9 pr-4 text-xs text-white placeholder-white/35 outline-none focus:border-blue-500/45 transition"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">University Email</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-400/50">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="alex@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-none border border-blue-500/20 bg-black py-2.5 pl-9 pr-4 text-xs text-white placeholder-white/35 outline-none focus:border-blue-500/45 transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* University */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">University / College</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-400/50">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="UC Berkeley"
                        value={formData.university}
                        onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                        className="w-full rounded-none border border-blue-500/20 bg-black py-2.5 pl-9 pr-4 text-xs text-white placeholder-white/35 outline-none focus:border-blue-500/45 transition"
                      />
                    </div>
                  </div>

                  {/* Graduation Year */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Academic Year</label>
                    <select
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full rounded-none border border-blue-500/20 bg-black px-3 py-2.5 text-xs text-white outline-none focus:border-blue-500/45 transition appearance-none"
                      style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='%2360a5fa' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`, backgroundPosition: 'right 8px center', backgroundRepeat: 'no-repeat', backgroundSize: '18px' }}
                    >
                      <option value="Freshman">Freshman (1st Year)</option>
                      <option value="Sophomore">Sophomore (2nd Year)</option>
                      <option value="Junior">Junior (3rd Year)</option>
                      <option value="Senior">Senior (4th Year)</option>
                      <option value="Graduate">Graduate Student</option>
                    </select>
                  </div>
                </div>

                {/* Primary Track of Interest */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Primary Ambassador Track</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Community & Events', 'Growth Marketing', 'Technical Advocacy'].map((track) => (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setFormData({ ...formData, interest: track })}
                        className={`py-2.5 px-3 text-[10px] font-bold uppercase tracking-wider rounded-none border transition ${
                          formData.interest === track
                            ? 'bg-blue-600 text-white border-blue-500 shadow-sm shadow-blue-500/20'
                            : 'bg-black text-white/50 border-blue-500/15 hover:border-blue-500/35 hover:text-blue-300'
                        }`}
                      >
                        {track}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Why do you want to join */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-white/40 font-mono uppercase tracking-wider">
                    Why do you want to represent our platform on campus? (Max 200 words)
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your campus involvement, leadership experiences, or interest in tech..."
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                    className="w-full rounded-none border border-blue-500/20 bg-black p-3 text-xs text-white placeholder-white/35 outline-none focus:border-blue-500/45 transition resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full relative flex items-center justify-center space-x-2 bg-blue-600 px-4 py-3.5 text-xs font-black uppercase tracking-[0.15em] text-white transition hover:bg-blue-500 active:scale-98 disabled:opacity-50 rounded-none border-0 shadow-sm shadow-blue-500/20"
                  id="submit-form-btn"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 animate-spin rounded-none border-2 border-black border-t-transparent" />
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
                id="success-message"
              >
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-none bg-blue-500/10 text-blue-400 border border-blue-500/30 shadow-md shadow-blue-500/10">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">
                    Application Received!
                  </h3>
                  <p className="text-white/60 text-xs max-w-sm mx-auto font-light leading-relaxed">
                    Thanks for applying, <span className="text-blue-400 font-semibold">{formData.name}</span>! We've sent a verification email to <span className="text-blue-400 font-semibold font-mono text-xs">{formData.email}</span>.
                  </p>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/15 rounded-none p-5 max-w-sm mx-auto text-left space-y-2 text-xs text-white/50">
                  <div className="text-blue-400 font-bold uppercase tracking-wider mb-1 text-[10px]">What happens next?</div>
                  <div>• Application Review: 2 to 3 business days.</div>
                  <div>• Zoom Interview invite: Sent via email.</div>
                  <div>• Onboarding & Swag delivery: Ready for Fall Semester.</div>
                </div>

                <button
                  onClick={handleReset}
                  className="rounded-none border border-blue-500/30 hover:border-blue-500 bg-blue-500/5 hover:bg-blue-500/10 px-8 py-3 text-xs font-bold uppercase tracking-[0.12em] text-blue-400 transition active:scale-98"
                  id="done-btn"
                >
                  Done
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
