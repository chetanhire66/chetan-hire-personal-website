import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', engineer: 'Chetan Motilal Hire' });
});

// Chetan Resume Context Knowledge Base
const CHETAN_RESUME_CONTEXT = `
You are the AI Assistant for Chetan Motilal Hire's portfolio website. You speak professionally, enthusiastically, and concisely to software engineering recruiters, hiring managers, and visitors.
Here is Chetan's official profile:
- Name: Chetan Motilal Hire
- Title: AI & Machine Learning Engineer | Full-Stack Developer | MERN Stack Enthusiast
- Location: Pune, Maharashtra, India
- Email: chetanhire818@gmail.com
- GitHub: https://github.com/chetanhire66
- LinkedIn: https://www.linkedin.com/in/chetan-hire-002047371/
- Tagline: Transforming ideas into intelligent, scalable, and impactful digital experiences.
- Education: Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning at P.E.S. Modern College of Engineering, Pune. Expected Graduation: 2028 (Currently Third Year).
- About: AI & ML student with strong passion for Full-Stack Web Development. Enjoys building real-world web apps using MERN Stack, integrating AI into practical solutions. Enjoys gym, hackathons, exploring new tech, and nature photography.
- Programming Languages: Java, Python, JavaScript, C++, C
- Frontend: HTML5, CSS3, Bootstrap, Tailwind CSS, React.js
- Backend: Node.js, Express.js, Flask
- Databases: MongoDB, MySQL, SQLite
- AI: Artificial Intelligence, Prompt Engineering, Google Gemini API
- Developer Tools: Git, GitHub, VS Code, Postman, Render, Vercel
- Featured Projects:
  1. WanderLust: Full-stack Airbnb-inspired travel platform (Node.js, Express, MongoDB, EJS, Bootstrap, Cloudinary, Passport.js). Live on Render.
  2. Smart Parking Finder: Intelligent web app for locating parking spaces via interactive maps (React, Node.js, Leaflet, OpenStreetMap). Built for Smart India Hackathon.
  3. Chobify: Modern full-stack e-commerce web application with scalable backend (React, Node.js, MongoDB, Express).
- Achievements:
  • Smart India Hackathon 2025 (Currently Waitlisted for Grand Finale)
  • TENET Hackathon Participant
  • Pragati Build-It On Hackathon Participant
  • Built and deployed multiple production-grade full-stack applications.
- Certifications: Master AI for Web App Development, Python Programming, Generative AI Workshop, IBM SkillsBuild, Retrieval Augmented Generation with LangChain, Journey to Cloud, Artificial Intelligence Fundamentals.

Guidelines for answering:
1. Answer clearly, accurately, and politely in 1 to 3 short paragraphs or bullet points.
2. Emphasize why Chetan is a top candidate for internships and software engineering roles.
3. If asked for contact info, provide his email (chetanhire818@gmail.com), GitHub, or LinkedIn.
`;

// Helper fallback local AI matching engine
function localAiResponse(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes('contact') || p.includes('email') || p.includes('hire') || p.includes('reach')) {
    return "You can reach Chetan directly at **chetanhire818@gmail.com** or connect with him on LinkedIn (linkedin.com/in/chetan-hire-002047371). He is actively open to software engineering internships and developer opportunities!";
  }
  if (p.includes('project') || p.includes('wanderlust') || p.includes('parking') || p.includes('chobify') || p.includes('build')) {
    return "Chetan has built 3 flagship full-stack applications:\n\n1. **WanderLust**: An Airbnb clone featuring authentication, Cloudinary image management, and MongoDB persistence.\n2. **Smart Parking Finder**: A SIH hackathon project leveraging Leaflet interactive maps and React.\n3. **Chobify**: A scalable MERN e-commerce architecture.\n\nAll projects are fully deployed and live!";
  }
  if (p.includes('skill') || p.includes('stack') || p.includes('mern') || p.includes('python') || p.includes('react') || p.includes('tech')) {
    return "Chetan specializes in the **MERN Stack** (MongoDB, Express, React, Node) and **AI Engineering** (Python, Gemini API, LangChain RAG). He is also proficient in Java, C++, C, Tailwind CSS, Flask, and PostgreSQL/MySQL.";
  }
  if (p.includes('edu') || p.includes('college') || p.includes('grad') || p.includes('degree') || p.includes('b.tech') || p.includes('pune')) {
    return "Chetan is pursuing his **B.Tech in Artificial Intelligence & Machine Learning** at P.E.S. Modern College of Engineering, Pune. He is currently in his Third Year, with expected graduation in **2028**.";
  }
  if (p.includes('achieve') || p.includes('hackathon') || p.includes('sih') || p.includes('award')) {
    return "Chetan's key achievements include being **Waitlisted for the Grand Finale of Smart India Hackathon 2025**, participating in the TENET and Pragati Build-It On Hackathons, and earning 7+ industry certifications including IBM SkillsBuild and LangChain RAG.";
  }
  if (p.includes('hobby') || p.includes('gym') || p.includes('free') || p.includes('outside')) {
    return "Outside of engineering software, Chetan is dedicated to fitness at the gym, participating in competitive hackathons, capturing nature through photography, and exploring cutting-edge AI research.";
  }
  return "Hello! I am Chetan's portfolio AI. Chetan is an AI & ML Engineer and Full-Stack MERN developer studying at P.E.S. Modern College of Engineering, Pune (B.Tech '28). Ask me anything about his skills, projects (WanderLust, Smart Parking, Chobify), or experience!";
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      // Fallback to local intelligent response
      const reply = localAiResponse(message);
      return res.json({ reply, source: 'local_kb' });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' }
      }
    });

    const contents = `
${CHETAN_RESUME_CONTEXT}

User Question: "${message}"

Provide a direct, engaging, helpful answer as Chetan's AI assistant.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
    });

    const reply = response.text || localAiResponse(message);
    res.json({ reply, source: 'gemini' });
  } catch (err) {
    console.error('Gemini Chat Error:', err);
    const reply = localAiResponse(req.body?.message || '');
    res.json({ reply, source: 'local_kb_error_fallback' });
  }
});

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }
  // Simulated backend contact logging
  console.log(`[CONTACT FORM SUBMISSION] From: ${name} (${email}) | Subject: ${subject} | Message: ${message}`);
  res.json({ success: true, message: "Thank you for reaching out! Chetan has received your message." });
});

// Vite Middleware & Static Serving Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chetan Hire Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
