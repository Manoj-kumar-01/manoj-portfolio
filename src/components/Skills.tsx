import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful API', 'MongoDB', 'PHP', 'OAuth 2.0'],
  },
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++'],
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Firebase', 'Gen-AI Integration'],
  },
];

const SkillCard = ({ skill, index }: { skill: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.1, y: -5 }}
      className="glass-card rounded-lg px-4 py-3 text-center cursor-pointer glow-border"
    >
      <span className="font-medium text-foreground">{skill}</span>
    </motion.div>
  );
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            <span className="gradient-text">Skills & Technologies</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="text-2xl font-heading font-semibold text-primary mb-6">
                  {category.category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.skills.map((skill, index) => (
                    <SkillCard key={skill} skill={skill} index={index} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 glass-card rounded-2xl p-6"
          >
            <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
              Certifications
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary mt-1">▹</span>
                <span>Complete Web Design: HTML, CSS, JavaScript, Vue, React, Git - Udemy</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary mt-1">▹</span>
                <span>Python Essentials - Cisco Networking Academy</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary mt-1">▹</span>
                <span>Complete Course in C, C++, Java, and Python - DATAPRO</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
