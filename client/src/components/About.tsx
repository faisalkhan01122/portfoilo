import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export default function About() {
  const experience = [
    {
      company: "Light-House-Digital",
      role: "Frontend Developer",
      period: "02/2024 – Present",
      description: "Developing responsive web applications including E-Health platforms, recruitment systems, and company portfolios using React.js and Tailwind CSS."
    },
    {
      company: "Morosoft Technology",
      role: "Frontend Developer",
      period: "12/2023 – 02/2024",
      description: "Designed E-Market (Food Panda-like app) using React.js and Tailwind CSS, with admin/restaurant panels for order management."
    }
  ];

  const education = [
    {
      degree: "BSCS in Computer Science",
      institution: "Kohat University of Science & Technology",
      period: "06/2019 – 06/2023",
      description: "Final Year Project: KUST Study Zone (Web Application)"
    }
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">About Me</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Frontend Developer with a BSCS degree and 1+ year of experience building responsive web applications using React.js, JavaScript, and Tailwind CSS. Passionate about creating user-friendly interfaces, optimizing performance, and collaborating with cross-functional teams.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-primary" />
              <h3 className="font-display font-bold text-2xl">Experience</h3>
            </div>
            
            <div className="space-y-8">
              {experience.map((job, index) => (
                <div key={index} className="relative pl-8 border-l border-white/10 last:border-0">
                  <span className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="mb-1">
                    <span className="text-sm font-mono text-primary">{job.period}</span>
                  </div>
                  <h4 className="font-bold text-xl text-white">{job.role}</h4>
                  <p className="text-muted-foreground mb-2">{job.company}</p>
                  <p className="text-sm text-gray-400">{job.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="font-display font-bold text-2xl">Education</h3>
            </div>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-8 border-l border-white/10 last:border-0">
                  <span className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="mb-1">
                    <span className="text-sm font-mono text-primary">{edu.period}</span>
                  </div>
                  <h4 className="font-bold text-xl text-white">{edu.degree}</h4>
                  <p className="text-muted-foreground mb-2">{edu.institution}</p>
                  <p className="text-sm text-gray-400">{edu.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
