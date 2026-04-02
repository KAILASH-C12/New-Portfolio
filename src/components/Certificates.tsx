import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

const certificates = [
  {
    title: "Agile with Atlassian Jira",
    issuer: "Atlassian (Coursera)",
    date: "March 2026",
    link: "https://www.coursera.org/account/accomplishments/certificate/JT9MGGTQCJFE",
    color: "from-blue-600 to-indigo-500"
  },
  {
    title: "Cloud Computing",
    issuer: "LinkedIn",
    date: "November 2025",
    link: "https://www.linkedin.com/in/kailashchoudhary44/overlay/Certifications/866493745/treasury/",
    color: "from-orange-600 to-red-500"
  },
  {
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    date: "November 2025",
    link: "https://www.hackerrank.com/certificates/605073f45704",
    color: "from-yellow-400 to-amber-600"
  },
  {
    title: "OCI 2025 Generative AI Professional",
    issuer: "Oracle",
    date: "October 2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=CEFB9A537058DD516681BEE731CEEF49150E5BE3839C7EE90C8EC80084D18741",
    color: "from-red-600 to-rose-700"
  },
  {
    title: "OCI 2025 Data Science Professional",
    issuer: "Oracle",
    date: "September 2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=631409A7F2E1E5F232ACF40905AA78BA512239DE15548799FF099BC2EDB1A061",
    color: "from-emerald-600 to-teal-500"
  },
  {
    title: "Python for Data Science AI & Dev",
    issuer: "IBM (Coursera)",
    date: "January 2024",
    link: "https://www.coursera.org/account/accomplishments/verify/UK65EHYVCQKP?utm_source=mobile&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    color: "from-blue-500 to-sky-400"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Recognitions
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground"
          >
            Certificates & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Credentials.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="h-full p-8 rounded-3xl bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden hover:scale-105 hover:shadow-xl hover:shadow-accent/20">
                {/* Decorative Gradient Blob */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-5 blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
                
                <Award className="text-accent mb-6 group-hover:scale-110 transition-transform duration-500" size={32} />
                
                <h3 className="text-xl font-heading font-bold text-foreground mb-2 leading-tight group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-foreground/70 font-medium mb-6">
                  {cert.issuer}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <Calendar size={14} /> {cert.date}
                  </div>
                  
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-foreground/60 hover:text-accent transition-all duration-300"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>

                <div className="absolute top-8 right-8 text-emerald-500/0 group-hover:text-emerald-500/40 transition-all">
                  <CheckCircle2 size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
