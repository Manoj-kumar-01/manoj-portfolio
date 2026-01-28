import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Web Developer Intern',
    company: 'ShadowFox',
    period: 'December 2024 - February 2025',
    location: 'Visakhapatnam, India',
    achievements: [
      'Developed responsive web applications using HTML, CSS, and JavaScript',
      'Implemented OAuth 2.0 and stateful authentication for enhanced security',
      'Integrated RESTful APIs for seamless client-server communication',
      'Created two-factor authentication systems using node-2fa and Google reCAPTCHA',
      'Integrated Gen-AI (Gemini 1.5 flash) for chatbot functionalities',
      'Managed version control using Git for efficient collaboration',
    ],
  },
  {
    title: 'Intern',
    company: 'Port Authority',
    period: 'June 2025 - July 2025 (Present)',
    location: 'Visakhapatnam, India',
    achievements: [
      'Currently working on port management systems',
      'Gaining practical experience in enterprise software development',
    ],
  },
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            <span className="gradient-text">Experience</span>
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-card rounded-2xl p-8 glow-border hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Briefcase className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-heading font-semibold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-lg text-primary font-medium">{exp.company}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start md:items-end gap-2 mt-4 md:mt-0">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={16} />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: index * 0.2 + i * 0.1 }}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="text-primary mt-1.5">▹</span>
                      <span className="flex-1">{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
