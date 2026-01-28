import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            <span className="gradient-text">Featured Project</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 md:p-12 glow-border relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Lightbulb className="text-white" size={32} />
              </div>
              <div>
                <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                  Entrepreneurship Initiative
                </span>
                <h3 className="text-3xl font-heading font-bold text-foreground">
                  Career Guidance & Skill Development Platform
                </h3>
              </div>
            </div>

            <div className="mb-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
                In Progress - Founder & Developer
              </span>

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Developing an innovative AI-powered career guidance platform that revolutionizes how individuals 
                discover career paths and develop skills. The platform combines cutting-edge AI technology with 
                practical skill development to bridge the gap between education and employment.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-2 text-foreground">Career Matching</h4>
                  <p className="text-sm text-muted-foreground">
                    AI-powered job role exploration and company matching based on skills and interests
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-2 text-foreground">Skill Gap Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Identifies skill gaps and provides personalized learning paths with curated resources
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-2 text-foreground">Assessment System</h4>
                  <p className="text-sm text-muted-foreground">
                    Validates skills through projects and assessments for credible professional growth
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="font-heading font-semibold mb-4 text-foreground">Technologies Used</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {['AI/ML', 'React', 'Node.js', 'MongoDB', 'REST APIs', 'Data Analytics'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                  View Project
                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" className="glass-card glow-border">
                  <Github className="mr-2 h-4 w-4" />
                  Source Code
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
