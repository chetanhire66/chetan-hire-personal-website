import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, ExternalLink, Mail, MapPin, Github, Linkedin, Briefcase, GraduationCap, Award, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:fixed print:inset-0">
        
        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-900 light:bg-white text-slate-100 light:text-slate-900 border border-slate-800 light:border-slate-200 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden print:max-h-none print:max-w-none print:border-none print:shadow-none print:rounded-none"
        >
          {/* Modal Header Bar */}
          <div className="p-6 bg-slate-950 light:bg-slate-100 border-b border-slate-800 light:border-slate-200 flex items-center justify-between print:hidden">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs text-slate-400 light:text-slate-600 ml-2 font-bold">Chetan_Hire_Resume_2026.pdf</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl text-xs font-bold glass-card hover:bg-slate-800 flex items-center gap-1.5 text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 transition-colors"
              >
                <Printer className="w-4 h-4 text-blue-400" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                aria-label="Close Resume"
                className="p-2 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-400 light:text-slate-700 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Area */}
          <div className="p-8 sm:p-12 overflow-y-auto space-y-10 font-sans print:p-10 print:text-black">
            
            {/* Top Header Contact */}
            <div className="border-b border-slate-800 light:border-slate-300 pb-8 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gradient-primary print:text-black">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-sm sm:text-base font-bold text-slate-300 light:text-slate-700 mt-1">
                    {PERSONAL_INFO.title}
                  </p>
                </div>
                <div className="text-xs font-mono space-y-1 text-slate-400 light:text-slate-600 print:text-slate-700">
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-blue-500" /> {PERSONAL_INFO.location}</p>
                  <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-purple-500" /> {PERSONAL_INFO.email}</p>
                  <p className="flex items-center gap-1.5"><Github className="w-3.5 h-3.5 text-slate-300 light:text-slate-800" /> github.com/chetanhire66</p>
                  <p className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-blue-600" /> linkedin.com/in/chetan-hire-002047371</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 leading-relaxed max-w-3xl">
                {PERSONAL_INFO.tagline} Highly motivated Artificial Intelligence & Machine Learning student with robust Full-Stack MERN web development capabilities. Experience building deployed enterprise-grade marketplaces and geolocation hackathon prototypes.
              </p>
            </div>

            {/* Education Section */}
            <div className="space-y-4">
              <h2 className="text-base font-mono font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 border-b border-slate-800 light:border-slate-200 pb-2 print:text-blue-700">
                <GraduationCap className="w-4 h-4" /> Education
              </h2>
              <div className="flex justify-between items-start text-sm">
                <div>
                  <h3 className="font-bold text-slate-100 light:text-slate-900">{PERSONAL_INFO.education.institution}</h3>
                  <p className="text-slate-300 light:text-slate-700 font-semibold">{PERSONAL_INFO.education.degree} in {PERSONAL_INFO.education.major}</p>
                </div>
                <div className="text-right font-mono text-xs text-slate-400 light:text-slate-600 font-semibold">
                  <p>Expected {PERSONAL_INFO.education.expectedGraduation}</p>
                  <p className="text-purple-400 print:text-purple-700">{PERSONAL_INFO.education.currentYear}</p>
                </div>
              </div>
            </div>

            {/* Featured Projects Section */}
            <div className="space-y-6">
              <h2 className="text-base font-mono font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 border-b border-slate-800 light:border-slate-200 pb-2 print:text-blue-700">
                <Briefcase className="w-4 h-4" /> Flagship Technical Projects
              </h2>

              <div className="space-y-5">
                {/* WanderLust */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-100 light:text-slate-900">WanderLust — Full-Stack Travel Marketplace</span>
                    <span className="text-xs font-mono text-blue-400 font-semibold">Node.js | Express | MongoDB | Cloudinary | Passport.js</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 light:text-slate-700 space-y-1 pl-1 leading-relaxed">
                    <li>Architected an Airbnb-inspired travel marketplace platform enabling users to explore, create, edit, and review luxury accommodations.</li>
                    <li>Integrated Passport.js authentication session protection and Cloudinary CDN storage pipelines for high-resolution listing imagery.</li>
                    <li>Designed scalable MongoDB schemas with Mongoose ORM for relational customer reviews and geolocation data points.</li>
                  </ul>
                </div>

                {/* Smart Parking Finder */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-100 light:text-slate-900">Smart Parking Finder — Smart India Hackathon Prototype</span>
                    <span className="text-xs font-mono text-blue-400 font-semibold">React.js | Node.js | Leaflet API | OpenStreetMap</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 light:text-slate-700 space-y-1 pl-1 leading-relaxed">
                    <li>Engineered an intelligent urban parking navigation web app developed specifically for Smart India Hackathon.</li>
                    <li>Leveraged Leaflet interactive maps and OpenStreetMap geolocation routing to assist commuters in locating vacant parking zones.</li>
                  </ul>
                </div>

                {/* Chobify */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-100 light:text-slate-900">Chobify — Modern E-Commerce Web Application</span>
                    <span className="text-xs font-mono text-blue-400 font-semibold">React.js | Express.js | MongoDB | REST API</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 light:text-slate-700 space-y-1 pl-1 leading-relaxed">
                    <li>Developed responsive client interfaces coupled with a scalable RESTful Express backend architecture for seamless online purchasing.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills Summary */}
            <div className="space-y-4">
              <h2 className="text-base font-mono font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 border-b border-slate-800 light:border-slate-200 pb-2 print:text-blue-700">
                <Code className="w-4 h-4" /> Technical Proficiency
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <p><strong>Languages:</strong> Java, Python, JavaScript (ES6+), C++, C, HTML5, CSS3</p>
                <p><strong>Frontend:</strong> React.js, Tailwind CSS, Bootstrap, Responsive Layouts</p>
                <p><strong>Backend:</strong> Node.js, Express.js, Flask, RESTful APIs, Passport.js</p>
                <p><strong>Database & Cloud:</strong> MongoDB, MySQL, SQLite, Cloudinary, Render, Vercel</p>
                <p className="sm:col-span-2"><strong>AI & Developer Tools:</strong> Artificial Intelligence Core, Prompt Engineering, Google Gemini API, Git, GitHub Workflow, VS Code, Postman</p>
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div className="space-y-4">
              <h2 className="text-base font-mono font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 border-b border-slate-800 light:border-slate-200 pb-2 print:text-blue-700">
                <Award className="w-4 h-4" /> Key Honors & Certifications
              </h2>
              <div className="text-xs space-y-1.5 text-slate-300 light:text-slate-700 leading-relaxed">
                <p>• <strong>Smart India Hackathon 2025:</strong> Currently Waitlisted for Grand Finale out of nationwide participating engineering teams.</p>
                <p>• <strong>Competitive Hackathons:</strong> Active participant in TENET Tech Hackathon and Pragati Build-It On Hackathon.</p>
                <p>• <strong>Industry Credentials:</strong> Master AI for Web App Development, Retrieval Augmented Generation with LangChain, IBM SkillsBuild, Python Programming Mastery, Generative AI Workshop, Journey to Cloud.</p>
              </div>
            </div>

          </div>

          {/* Modal Footer Bar */}
          <div className="p-6 bg-slate-950 light:bg-slate-100 border-t border-slate-800 light:border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400 print:hidden">
            <span>Prepared for Recruiter Evaluation</span>
            <button
              onClick={handlePrint}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg transition-all"
            >
              Print Clean PDF
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};
