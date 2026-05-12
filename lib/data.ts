export const portfolioData = {
  personal: {
    name: 'Phaiboon Pilachai',
    nameEn: 'Phaiboon Pilachai',
    title: 'Full-Stack Engineer · AI/ML · IoT Systems',
    subtitle: '5th Year @ KMUTT · Computer Engineering',
    email: 'phaiboonnice@gmail.com',
    phone: '096-249-2611',
    location: 'Bangkok, Thailand',
    github: 'github.com/athip-panich',
    status: 'Open to full-time roles & freelance projects',
  },

  education: [
    {
      school: "King Mongkut's Institute of Technology Thonburi (KMUTT)",
      degree: "Bachelor's Degree — Industrial Education and Technology",
      major: 'Electrical Engineering | Specialization: Computer Engineering',
      gpa: '3.18 / 4.0',
      year: '5th Year',
      expected: 'May 2026',
      courses: ['Data Structures & Algorithms', 'OOP', 'Embedded Systems', 'Artificial Intelligence'],
    },
    {
      school: 'Suankularb Wittayalai Thonburi School',
      degree: 'Sci-Math',
      major: '',
      gpa: '',
      year: '',
      expected: 'March 2021',
      courses: [],
    },
  ],

  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'C/C++', 'HTML', 'CSS'],
    },
    {
      category: 'Frameworks',
      items: ['Next.js', 'React.js', 'NestJS', 'Node.js', 'Laravel', 'Tailwind CSS'],
    },
    {
      category: 'AI / ML',
      items: ['PyTorch', 'TensorFlow', 'YOLO', 'Roboflow', 'Gemini API'],
    },
    {
      category: 'Cloud / DevOps',
      items: ['Docker', 'Firebase', 'Cloudflare', 'Namecheap', 'Git'],
    },
    {
      category: 'Databases',
      items: ['MongoDB (Mongoose)', 'MySQL', 'Firebase'],
    },
    {
      category: 'IoT & Tools',
      items: ['Raspberry Pi', 'ESP8266/ESP32', 'Node-RED', 'MQTT', 'Postman', 'GitHub'],
    },
  ],

  experience: [
    {
      title: 'Backend Developer Intern',
      company: 'Chutima Technology Company',
      date: 'May 2023 – Jul 2023',
      location: 'Bangkok, Thailand',
      bullets: [
        'Designed scalable RESTful APIs with NestJS and Node.js, implementing JWT auth and RBAC',
        'Engineered modular MongoDB schemas supporting robust CRUD and complex data relationships',
        'Containerized backend services with Docker, significantly improving API performance and deployment reliability',
        'Integrated third-party APIs and ensured seamless workflow between frontend and backend teams',
      ],
    },
    {
      title: 'Teaching Intern — Computer Science & AI',
      company: 'Mathayomwatsing School',
      date: 'May 2025 – Mar 2026',
      location: 'Bangkok, Thailand',
      bullets: [
        'Facilitated comprehensive classes on programming, full-stack web development, and AI fundamentals',
        'Mentored students in developing hands-on technical projects, translating complex AI models into practical applications',
      ],
    },
    {
      title: 'Event Coordinator & Tech Instructor',
      company: 'AI Innovation Workshop & Tech Creator Camp',
      date: 'March 2026',
      location: 'Bangkok, Thailand',
      bullets: [
        'Organized and led interactive workshops focused on AI and web development for aspiring software engineers',
        'Designed learning materials and delivered technical sessions for real-world system development',
      ],
    },
  ],

  projects: [
    {
      name: 'BinGenius',
      subtitle: 'AI-Powered Smart Waste Management',
      description:
        'Real-time AI waste classification using YOLO deployed on Raspberry Pi for edge inference, with an MQTT-based IoT pipeline controlling ESP8266 sensors. Node-RED handles data flows; PHP/MySQL web dashboard monitors system logs, all containerized with Docker.',
      stack: ['Python', 'Laravel', 'PHP', 'MySQL', 'YOLO', 'Roboflow', 'Gemini API', 'Raspberry Pi', 'Node-RED', 'MQTT', 'Docker'],
      highlight: true,
    },
    {
      name: 'E-commerce Backend',
      subtitle: 'Architecture & API Design',
      description:
        'Scalable backend services built with NestJS and Node.js inside Docker containers. Robust coupon and seller product modules with advanced validation logic and MongoDB schema design for stock and pricing consistency.',
      stack: ['NestJS', 'Node.js', 'MongoDB', 'Docker', 'Postman'],
      highlight: false,
    },
    {
      name: 'Corporate Web Development',
      subtitle: 'Athip Panich & Boonpok Recycle',
      description:
        'Responsive corporate websites with Next.js, React.js, and TypeScript. Implemented i18n multilanguage support and SEO optimization. Firebase for backend services; Cloudflare for CDN, DNS, and security; deployed via Namecheap.',
      stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Cloudflare', 'Namecheap'],
      highlight: false,
    },
    {
      name: 'Intelligent Facial Analysis',
      subtitle: 'Academic Research System',
      description:
        'Advanced facial analysis system for academic research using Python and the Gemini API. Built a real-time web dashboard with Next.js, TypeScript, Tailwind CSS, and Firebase for live monitoring.',
      stack: ['Next.js', 'React.js', 'TypeScript', 'Python', 'Firebase', 'Gemini API'],
      highlight: false,
    },
  ],
}
