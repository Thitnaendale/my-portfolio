import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Enable smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Project data with multiple images
  const projects = [
    {
      id: 1,
      title: "Studio & Equipment Booking System",
      company: "Kuraz Technologies — Internship",
      description: "Replaced manual paper-based booking with a full digital solution for studios and equipment rental.",
      role: "Mobile App Developer (Team of 2)",
      tech: "Flutter, Dart, REST APIs, Payment Gateway",
      challenge: "Implemented real-time availability checks across multiple studio types (podcast, music, video) preventing overlapping bookings.",
      outcome: "Staff can now book studios and equipment in under 3 minutes (down from 15+ minutes of manual paperwork).",
      mainImage: "/images/studio-home.jpg",
      images: [
        "/images/studio-home.jpg",
        "/images/studio-login.jpg",
        "/images/studio-bookings.jpg",
        "/images/studio-profile.jpg"
      ],
      github: "https://github.com/meklithab/studio_management_system/tree/master/flutter_frontend",
      demo: null
    },
    {
      id: 2,
      title: "Vehicle Management System",
      company: "INSA — Internship",
      description: "Digitized government vehicle fleet management — from manual spreadsheets to a full web application.",
      role: "Full-stack Developer (Team of 6) — Vehicle Assignment Module",
      tech: "Spring Boot, React, PostgreSQL, REST APIs",
      challenge: "Designed complex assignment logic handling vehicle types, employee ranks, and department priorities.",
      outcome: "Successfully deployed and trained INSA staff. Eliminated manual data entry errors in vehicle assignments.",
      mainImage: "/images/tms-hero.png",
      images: [
        "/images/tms-hero.png",
        "/images/tms-fleet.jpg",
        "/images/tms-dashboard.jpg"
      ],
      github: null,
      demo: null
    },
    {
      id: 3,
      title: "House Rental Management System",
      company: "HCI Design Project",
      description: "Designed an intuitive house rental platform applying Human-Computer Interaction principles.",
      role: "UI/UX Designer (Led user research and design)",
      tech: "Figma, User Testing, HCI Methodologies",
      challenge: "Reducing cognitive load and navigation confusion in rental platforms.",
      outcome: "35% reduction in navigation confusion, 85% of testers rated it 'intuitive' or 'very intuitive'.",
      mainImage: "/images/rentmaster-home.png",
      images: [
        "/images/rentmaster-home.png",
        "/images/rentmaster-dashboard.png",
        "/images/rentmaster-tenants.png",
        "/images/rentmaster-login.png"
      ],
      github: null,
      demo: "https://dig-gills-42719003.figma.site/"
    }
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500 text-gray-900 dark:text-gray-100">
        
        {/* Navbar */}
        <nav className="flex flex-wrap justify-between items-center p-4 md:p-6 max-w-6xl mx-auto sticky top-0 bg-gray-100/90 dark:bg-gray-900/90 backdrop-blur-sm z-50">
          <h1 className="text-2xl font-bold">Thitna Endale</h1>
          <div className="flex items-center gap-4">
            <div className="space-x-4 md:space-x-6 text-sm md:text-base">
              <a href="#about" className="hover:text-purple-500 transition">About</a>
              <a href="#projects" className="hover:text-purple-500 transition">Projects</a>
              <a href="#skills" className="hover:text-purple-500 transition">Skills</a>
              <a href="#contact" className="hover:text-purple-500 transition">Contact</a>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-purple-200 dark:hover:bg-purple-700 transition text-sm"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center mt-12 md:mt-24 px-4 min-h-[70vh]">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I'm Thitna Endale
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-sm font-semibold">
              🎓 CGPA: 3.84
            </span>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-semibold">
              📅 Graduated: June 2026
            </span>
          </div>
          <p className="text-xl md:text-2xl mb-6 max-w-2xl">
            Software Engineer | Mobile & Web Developer | UI/UX Designer
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl">
            I build digital products that don't choose between beauty and function — bridging code and user experience.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              className="px-6 py-3 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
            >
              View My Work
            </a>
            <a
              href="/Thitna_Endale_CV.pdf"
              download
              className="px-6 py-3 border border-purple-500 text-purple-600 dark:text-purple-400 rounded hover:bg-purple-500 hover:text-white dark:hover:text-white transition"
            >
              📄 Download CV
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-12 flex justify-center">
            <div className="animate-bounce text-purple-500 text-3xl">
              ⬇
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen p-6 md:p-8 flex flex-col justify-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
          <div className="space-y-4 text-lg">
            <p>
              I'm a <span className="font-semibold text-purple-600 dark:text-purple-400">Software Engineering graduate (CGPA: 3.84)</span> from Addis Ababa, Ethiopia, with a passion for building products that are both functional and delightful to use.
            </p>
            <p>
              Through two internships at <span className="font-semibold">Kuraz Technologies</span> and <span className="font-semibold">INSA</span> I've gained real-world experience in mobile development (Flutter), full-stack web (Spring Boot + React), and UI/UX design (Figma + HCI principles).
            </p>
            <p>
              I believe great software starts with understanding people. That's why I combine <span className="font-semibold">clean code</span> with <span className="font-semibold">human-centered design</span> creating products that work seamlessly and feel intuitive.
            </p>
            <p className="text-purple-600 dark:text-purple-400 font-semibold">
              🎯 Open to: Junior Full-Stack Developer | Mobile Developer | Product Engineer roles
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen p-6 md:p-8 bg-gray-200 dark:bg-gray-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 max-w-4xl mx-auto">Projects</h2>

          <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 overflow-hidden flex flex-col"
              >
                {/* Main Image */}
                <div className="h-48 bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 overflow-hidden relative">
                  {project.mainImage ? (
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '';
                        e.target.className = 'w-full h-full object-cover hidden';
                        e.target.parentElement.innerHTML = `
                          <div class="w-full h-full flex items-center justify-center bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-center p-4">
                            <span class="text-sm">📱 ${project.title}</span>
                          </div>
                        `;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-center p-4">
                      <span className="text-sm">📱 {project.title}</span>
                    </div>
                  )}
                  {/* Image count badge */}
                  {project.images && project.images.length > 1 && (
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                      {project.images.length} images
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold mb-1">
                    {project.company}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 flex-1">
                    {project.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Role:</span> {project.role}
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.split(',').map((tech, i) => (
                      <span key={i} className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-auto">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                      >
                        GitHub →
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                      >
                        Live Demo →
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-semibold ml-auto"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen p-6 md:p-8 flex flex-col justify-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Skills</h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">💻 Development</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Flutter & Dart</li>
                <li>React / React Native</li>
                <li>JavaScript / TypeScript</li>
                <li>Spring Boot (Java)</li>
                <li>REST APIs</li>
                <li>PostgreSQL</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">🎨 UI/UX Design</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Figma / Prototyping</li>
                <li>Wireframing</li>
                <li>Human-Computer Interaction (HCI)</li>
                <li>Usability Testing</li>
                <li>Interaction Design</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">🛠️ Tools</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Git & GitHub</li>
                <li>Tailwind CSS</li>
                <li>Responsive Design</li>
                <li>Component-based UI</li>
                <li>Agile / Scrum</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen p-6 md:p-8 bg-gray-200 dark:bg-gray-800 flex flex-col justify-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-lg mb-8">
            I'm currently open to junior developer roles — let's talk!
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-2xl">📧</span>
              <a href="mailto:thitnaendale@gmail.com" className="text-purple-600 dark:text-purple-400 hover:underline text-lg">
                thitnaendale@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl">💼</span>
              <a href="https://linkedin.com/in/thitnaendale" target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 hover:underline text-lg">
                linkedin.com/in/thitnaendale
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl">🐙</span>
              <a href="https://github.com/Thitnaendale" target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 hover:underline text-lg">
                github.com/Thitnaendale
              </a>
            </div>
          </div>

          <div className="mt-8 p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              📍 Addis Ababa, Ethiopia · 🎓 CGPA: 3.84 · 📅 Graduated: June 2026
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-700">
          <p>© 2026 Thitna Endale — Built with React & Tailwind</p>
        </footer>
      </div>

      {/* Project Detail Modal — FIXED DARK MODE TEXT */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" 
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedProject.title}</h2>
              <button 
                onClick={() => setSelectedProject(null)} 
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Company & Role */}
            <div className="text-sm text-purple-600 dark:text-purple-400 font-semibold mb-2">
              {selectedProject.company}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{selectedProject.description}</p>

            {/* Image Gallery — All Images */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">📸 Screenshots</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedProject.images.map((img, index) => (
                    <div key={index} className="bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden h-32 md:h-40">
                      <img
                        src={img}
                        alt={`${selectedProject.title} screenshot ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.className = 'w-full h-full object-cover hidden';
                          e.target.parentElement.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs p-2 text-center">
                              📷 Screenshot ${index + 1}
                            </div>
                          `;
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Details — FIXED: All text now has dark mode variants */}
            <div className="space-y-3 text-sm text-gray-800 dark:text-gray-200">
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Role:</span> {selectedProject.role}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Tech Stack:</span> {selectedProject.tech}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Challenge:</span> {selectedProject.challenge}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Outcome:</span> {selectedProject.outcome}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              {selectedProject.github && (
                <a 
                  href={selectedProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                >
                  View on GitHub →
                </a>
              )}
              {selectedProject.demo && (
                <a 
                  href={selectedProject.demo} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                >
                  View Live Demo →
                </a>
              )}
              <button 
                onClick={() => setSelectedProject(null)} 
                className="ml-auto px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;