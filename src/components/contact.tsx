import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, ArrowUpRight, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/KAILASH-C12', color: 'hover:text-foreground', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/kailashchoudhary44', color: 'hover:text-blue-400', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:kc3737381@gmail.com', color: 'hover:text-red-400', label: 'Email' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`New message from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:kc3737381@gmail.com?subject=${subject}&body=${body}`;
    
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <footer id="contact" className="pt-24 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-foreground leading-tight">
              Let's build something <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">extraordinary.</span>
            </h2>
            <p className="text-foreground/60 text-lg max-w-lg leading-relaxed">
              Open for collaborations, interesting projects, or just a friendly chat about tech. Feel free to reach out!
            </p>
            
            <div className="flex items-center gap-6">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className={`text-foreground/40 transition-colors ${link.color}`}
                  title={link.label}
                >
                  <link.icon size={38} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="p-8 md:p-12 rounded-3xl bg-card border border-border/50 backdrop-blur-sm relative group overflow-hidden">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              <div className="relative z-10">
                <h3 className="text-3xl font-heading font-bold text-foreground mb-2">Send me a message</h3>
                <p className="text-foreground/60 text-sm mb-8">I'll get back to you as soon as possible</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 gap-4"
                  >
                    <CheckCircle size={48} className="text-accent animate-bounce" />
                    <p className="text-foreground font-semibold text-center">Message sent! I'll reply soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border/60 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/50 transition-all dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border/60 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/50 transition-all dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <textarea
                        name="message"
                        placeholder="Your message..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-border/60 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/50 transition-all resize-none dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!formData.name || !formData.email || !formData.message}
                      className="w-full px-6 py-3 rounded-lg bg-accent text-white font-semibold flex items-center justify-center gap-2 hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-accent/30"
                    >
                      <Send size={18} />
                      Send Message
                    </button>
                  </form>
                )}

                <div className="mt-6 pt-6 border-t border-border/30 text-center">
                  <p className="text-foreground/60 text-sm">Or email me directly:</p>
                  <a 
                    href="mailto:kc3737381@gmail.com" 
                    className="text-accent hover:text-accent/80 font-semibold transition-colors inline-flex items-center gap-2 mt-2"
                  >
                    kc3737381@gmail.com
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pt-12 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-6 text-foreground/50 text-sm font-medium">
          <p>© 2026 KAILASH CHOUDHARY. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#home" className="hover:text-accent transition-colors">Home</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#internship" className="hover:text-accent transition-colors">Experience</a>
          </div>
          <p className="flex items-center gap-2">
            Built with <span className="text-red-500">❤️</span> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;