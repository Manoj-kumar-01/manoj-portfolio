import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            <span className="gradient-text">About Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate Web Developer currently interning at ShadowFox, where I specialize in creating 
                seamless web experiences using modern technologies. My journey in web development has equipped me 
                with a strong foundation in both frontend and backend technologies.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                With expertise in HTML, CSS, JavaScript, React, and Node.js, I've successfully implemented secure 
                authentication systems, integrated APIs, and developed AI-powered features including chatbots using 
                Gemini 1.5 flash.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently, I'm also working on an innovative AI-powered Career Guidance & Skill Development Platform 
                that helps users discover career paths, match with opportunities, and bridge skill gaps through 
                structured learning resources.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card rounded-2xl p-8 space-y-6"
            >
              <h3 className="text-2xl font-heading font-semibold text-primary mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground">Visakhapatnam, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:mk8790294044@gmail.com" className="text-foreground hover:text-primary transition-colors">
                      mk8790294044@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href="tel:+917416671907" className="text-foreground hover:text-primary transition-colors">
                      +91 7416671907
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h4 className="text-lg font-heading font-semibold mb-4">Education</h4>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Intermediate (MPC)</p>
                    <p className="text-sm text-muted-foreground">Ramabanam Junior College - 2023</p>
                  </div>
                  <div>
                    <p className="font-medium">ICSE (10th Grade)</p>
                    <p className="text-sm text-muted-foreground">St. Ann's High School - 2021</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
