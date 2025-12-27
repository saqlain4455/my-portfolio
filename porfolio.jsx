import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code, Briefcase, GraduationCap, User, ExternalLink, Menu, X, Award, Phone } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const theme = {
    name: 'Matrix',
    bg: 'from-black via-green-950 to-black',
    card: 'bg-black/80 border-green-500/30',
    accent: 'from-green-400 to-emerald-500',
    text: 'text-green-400',
    hover: 'hover:border-green-400',
    button: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-green-500/50'
  };

  const projects = [
    {
      title: "Learnsight E-Learning Platform",
      description: "Full-stack platform serving 200+ lessons with course enrollment, progress tracking, video streaming, and role-based authentication",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
      github: "https://github.com/saqlain4455",
      live: "https://insightlearn-1.onrender.com"
    },
    {
      title: "E-Commerce Platform",
      description: "Responsive application with cart management, wishlist, real-time search, and multi-criteria filtering with optimized performance",
      tech: ["React", "Redux Toolkit", "Tailwind CSS"],
      github: "https://github.com/saqlain4455",
      live: "#"
    },
    {
      title: "Interactive OS Simulator",
      description: "Desktop-style interface with drag-and-drop, window management, file explorer, text editor, and dynamic theme switching",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/saqlain4455",
      live: "#"
    }
  ];

  const skills = [
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "React.js & Redux", level: 88 },
    { name: "Node.js & Express.js", level: 85 },
    { name: "MongoDB & MySQL", level: 82 },
    { name: "HTML5 & CSS3", level: 90 },
    { name: "Data Structures & Algorithms", level: 80 },
    { name: "Git & GitHub", level: 85 },
    { name: "RESTful APIs & JWT", level: 85 }
  ];

  const certifications = [
    "Advanced Software Engineering Virtual Experience – Walmart (Forage)",
    "Node.js and Express.js Backend Development – Udemy"
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg} text-white transition-all duration-500`}>
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, currentColor 1px, transparent 1px),
                           radial-gradient(circle at 80% 80%, currentColor 1px, transparent 1px),
                           radial-gradient(circle at 40% 20%, currentColor 1px, transparent 1px)`,
          backgroundSize: '50px 50px, 80px 80px, 60px 60px',
          animation: 'drift 20s ease-in-out infinite'
        }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full ${theme.card} backdrop-blur-md z-40 border-b`}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className={`text-2xl font-bold bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
            &lt;Saqlain /&gt;
          </div>
          
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-all relative group ${
                  activeSection === item ? theme.text : 'hover:text-gray-300'
                }`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${theme.accent} transition-all group-hover:w-full ${
                  activeSection === item ? 'w-full' : ''
                }`} />
              </button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className={`md:hidden ${theme.card} border-t`}>
            {['home', 'about', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-3 capitalize hover:bg-white/5"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 relative">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8 relative">
            <div className={`w-40 h-40 mx-auto bg-gradient-to-br ${theme.accent} rounded-full flex items-center justify-center mb-6 relative animate-pulse`}>
              <div className="absolute inset-2 bg-black rounded-full flex items-center justify-center">
                <Code size={80} className="text-white" />
              </div>
            </div>
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-r ${theme.accent} rounded-full blur-3xl opacity-20 animate-pulse`} />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-white relative">
            Shaik Saqlain
            <span className={`absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r ${theme.accent} blur-sm`} />
          </h1>
          <p className={`text-2xl md:text-3xl ${theme.text} mb-4 font-semibold`}>
            Full Stack Developer
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Crafting innovative web solutions with MERN Stack
          </p>
          <div className="flex gap-4 justify-center mb-8">
            {[
              { icon: Github, link: "https://github.com/saqlain4455" },
              { icon: Linkedin, link: "https://linkedin.com/in/saqlain-shaik" },
              { icon: Mail, link: "mailto:saqlain4881@gmail.com" },
              { icon: Phone, link: "tel:+917396608048" }
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`p-4 ${theme.card} backdrop-blur-sm rounded-full ${theme.hover} transition-all hover:scale-110 border group relative overflow-hidden`}
              >
                <item.icon size={24} className="relative z-10" />
                <div className={`absolute inset-0 bg-gradient-to-r ${theme.accent} opacity-0 group-hover:opacity-20 transition-opacity`} />
              </a>
            ))}
          </div>
          <button
            onClick={() => scrollToSection('projects')}
            className={`px-10 py-4 ${theme.button} rounded-full font-semibold transition-all hover:scale-105 shadow-lg relative overflow-hidden group`}
          >
            <span className="relative z-10">Explore My Work</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl">
          <h2 className={`text-5xl md:text-6xl font-bold mb-12 text-center ${theme.text}`}>
            <User className="inline mr-3" />
            About Me
          </h2>
          <div className={`${theme.card} backdrop-blur-sm rounded-3xl p-10 border relative overflow-hidden`}>
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${theme.accent} rounded-full blur-3xl opacity-10`} />
            <p className="text-lg text-gray-300 mb-6 relative z-10">
              Computer Science graduate with hands-on experience building full-stack web applications 
              using the MERN stack (MongoDB, Express.js, React.js, Node.js). I have developed multiple 
              real-world projects including an e-learning platform, e-commerce application, and 
              interactive OS simulator.
            </p>
            <p className="text-lg text-gray-300 mb-8 relative z-10">
              With strong fundamentals in JavaScript, Data Structures & Algorithms, and Object-Oriented 
              Programming, I am passionate about creating efficient, scalable web solutions. I specialize 
              in building RESTful APIs, implementing secure authentication, and optimizing database performance.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-10 relative z-10">
              <div className={`flex items-start gap-4 p-6 rounded-2xl bg-white/5 border ${theme.hover} transition-all`}>
                <GraduationCap className={`${theme.text} mt-1 flex-shrink-0`} size={28} />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Education</h3>
                  <p className="text-gray-300">B.Tech in Computer Science</p>
                  <p className="text-gray-400">Malla Reddy Institute of Technology</p>
                  <p className="text-gray-500 text-sm">Nov 2021 – Aug 2025</p>
                </div>
              </div>
              <div className={`flex items-start gap-4 p-6 rounded-2xl bg-white/5 border ${theme.hover} transition-all`}>
                <Briefcase className={`${theme.text} mt-1 flex-shrink-0`} size={28} />
                <div>
                  <h3 className="font-semibold text-xl mb-2">Looking For</h3>
                  <p className="text-gray-300">Entry-Level Developer Role</p>
                  <p className="text-gray-400">Full Stack / Backend</p>
                  <p className="text-gray-500 text-sm">Open to opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-5xl w-full">
          <h2 className={`text-5xl md:text-6xl font-bold mb-12 text-center ${theme.text}`}>
            <Code className="inline mr-3" />
            Technical Arsenal
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className={`${theme.card} backdrop-blur-sm rounded-2xl p-6 border ${theme.hover} transition-all hover:scale-105 relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${theme.accent} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="flex justify-between mb-3 relative z-10">
                  <span className="font-semibold text-lg">{skill.name}</span>
                  <span className={theme.text}>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden relative">
                  <div
                    className={`bg-gradient-to-r ${theme.accent} h-full rounded-full transition-all duration-1000 shadow-lg`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className={`${theme.card} backdrop-blur-sm rounded-3xl p-10 border relative overflow-hidden`}>
            <div className={`absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br ${theme.accent} rounded-full blur-3xl opacity-10`} />
            <h3 className="text-3xl font-bold mb-8 text-center relative z-10">Technology Stack</h3>
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                { title: "Frontend", items: ["React.js", "Redux Toolkit", "Tailwind CSS", "HTML5 & CSS3"] },
                { title: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT & Middleware"] },
                { title: "Database & Tools", items: ["MongoDB & MySQL", "Git & GitHub", "Postman & VS Code", "CI/CD & NGINX"] }
              ].map((category, idx) => (
                <div key={idx} className="text-center">
                  <h4 className={`${theme.text} font-bold mb-4 text-xl`}>{category.title}</h4>
                  <ul className="space-y-3">
                    {category.items.map((item, i) => (
                      <li key={i} className="text-gray-300 bg-white/5 py-2 px-4 rounded-lg">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl w-full">
          <h2 className={`text-5xl md:text-6xl font-bold mb-12 text-center ${theme.text}`}>
            <Briefcase className="inline mr-3" />
            Featured Projects
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`${theme.card} backdrop-blur-sm rounded-3xl p-8 border ${theme.hover} transition-all hover:scale-105 hover:-translate-y-2 relative overflow-hidden group`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${theme.accent} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity`} />
                <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent relative z-10`}>
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed relative z-10">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 relative z-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 ${theme.text} hover:text-white transition-colors`}
                  >
                    <Github size={20} />
                    Code
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 ${theme.text} hover:text-white transition-colors`}
                    >
                      <ExternalLink size={20} />
                      Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl w-full">
          <h2 className={`text-5xl md:text-6xl font-bold mb-12 text-center ${theme.text}`}>
            <Award className="inline mr-3" />
            Certifications
          </h2>
          <div className="grid gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className={`${theme.card} backdrop-blur-sm rounded-2xl p-8 border ${theme.hover} transition-all hover:scale-102 group`}
              >
                <div className="flex items-start gap-4">
                  <Award className={`${theme.text} mt-1 flex-shrink-0 group-hover:scale-110 transition-transform`} size={28} />
                  <p className="text-lg text-gray-300">{cert}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full">
          <h2 className={`text-5xl md:text-6xl font-bold mb-12 text-center ${theme.text}`}>
            <Mail className="inline mr-3" />
            Let's Connect
          </h2>
          <div className={`${theme.card} backdrop-blur-sm rounded-3xl p-10 border relative overflow-hidden`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.accent} opacity-5`} />
            <p className="text-center text-gray-300 mb-10 text-lg relative z-10">
              I'm actively seeking entry-level software developer opportunities. 
              Let's build something amazing together!
            </p>
            <div className="flex flex-col gap-5 relative z-10">
              <a
                href="mailto:saqlain4881@gmail.com"
                className={`flex items-center justify-center gap-3 px-8 py-5 ${theme.button} rounded-2xl font-semibold shadow-lg transition-all hover:scale-105`}
              >
                <Mail size={24} />
                saqlain4881@gmail.com
              </a>
              <a
                href="tel:+917396608048"
                className={`flex items-center justify-center gap-3 px-8 py-5 bg-white/10 rounded-2xl font-semibold hover:bg-white/20 transition-all`}
              >
                <Phone size={24} />
                +91-73966-08048
              </a>
              <div className="flex gap-4 justify-center mt-4">
                <a
                  href="https://github.com/saqlain4455"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all flex items-center gap-2`}
                >
                  <Github size={20} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/saqlain-shaik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all flex items-center gap-2`}
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${theme.card} backdrop-blur-sm border-t py-8 text-center relative`}>
        <p className="text-gray-400">
          © 2024 Shaik Saqlain • Crafted with React & Tailwind CSS
        </p>
        <p className={`${theme.text} text-sm mt-2 font-semibold`}>
          MERN Stack Developer
        </p>
      </footer>

      <style jsx>{`
        @keyframes drift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, 20px); }
        }
      `}</style>
    </div>
  );
}