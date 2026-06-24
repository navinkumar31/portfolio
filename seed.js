require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const sampleProjects = [
  {
    title: 'AI-Powered Task Manager',
    description: 'A smart task management app with AI-based priority suggestions and natural language processing.',
    longDescription: 'Built a full-stack task management application that leverages OpenAI GPT-4 to automatically prioritize tasks, suggest deadlines, and provide productivity insights. Features real-time collaboration, drag-and-drop Kanban boards, and smart notifications.',
    technologies: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Socket.io', 'TailwindCSS'],
    category: 'fullstack',
    imageUrl: '/assets/project1.jpg',
    liveUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/yourusername/ai-task-manager',
    featured: true,
    stars: 128,
    order: 1
  },
  {
    title: 'E-Commerce Platform',
    description: 'A scalable e-commerce solution with payment integration, inventory management, and analytics dashboard.',
    longDescription: 'Built a complete e-commerce platform supporting thousands of products, Stripe payment processing, real-time inventory updates, and a rich analytics dashboard for store owners.',
    technologies: ['Next.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker', 'AWS S3'],
    category: 'fullstack',
    imageUrl: '/assets/project2.jpg',
    liveUrl: 'https://shop.example.com',
    githubUrl: 'https://github.com/yourusername/ecommerce',
    featured: true,
    stars: 89,
    order: 2
  },
  {
    title: 'Real-Time Chat Application',
    description: 'End-to-end encrypted messaging app with rooms, file sharing, and video calls.',
    longDescription: 'A secure messaging platform featuring end-to-end encryption, group chat rooms, file sharing, emoji reactions, and WebRTC-based video/audio calls.',
    technologies: ['React', 'Socket.io', 'WebRTC', 'Node.js', 'MongoDB', 'CryptoJS'],
    category: 'fullstack',
    imageUrl: '/assets/project3.jpg',
    liveUrl: 'https://chat.example.com',
    githubUrl: 'https://github.com/yourusername/chat-app',
    featured: true,
    stars: 210,
    order: 3
  },
  {
    title: 'ML Stock Predictor',
    description: 'Machine learning model that predicts stock trends using historical data and sentiment analysis.',
    longDescription: 'Developed a Python-based ML application using LSTM neural networks and BERT sentiment analysis on financial news to predict stock price movements with 73% accuracy.',
    technologies: ['Python', 'TensorFlow', 'BERT', 'Flask', 'Pandas', 'Plotly'],
    category: 'ai',
    imageUrl: '/assets/project4.jpg',
    liveUrl: '',
    githubUrl: 'https://github.com/yourusername/stock-predictor',
    featured: false,
    stars: 56,
    order: 4
  },
  {
    title: 'DevOps CI/CD Pipeline',
    description: 'Automated deployment pipeline with Docker, Kubernetes, and GitHub Actions for zero-downtime releases.',
    longDescription: 'Designed and implemented a complete CI/CD pipeline using GitHub Actions, Docker containers, and Kubernetes orchestration enabling automated testing, staging deployments, and blue-green production releases.',
    technologies: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'AWS', 'Prometheus'],
    category: 'backend',
    imageUrl: '/assets/project5.jpg',
    liveUrl: '',
    githubUrl: 'https://github.com/yourusername/devops-pipeline',
    featured: false,
    stars: 44,
    order: 5
  },
  {
    title: 'Portfolio Website',
    description: 'This very portfolio — built with Node.js, MongoDB, and vanilla JavaScript with stunning animations.',
    longDescription: 'Designed and developed a full-stack portfolio website featuring a REST API backend, MongoDB database for projects and messages, glassmorphism UI design, and smooth animations.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    category: 'fullstack',
    imageUrl: '/assets/project6.jpg',
    liveUrl: 'https://yourportfolio.com',
    githubUrl: 'https://github.com/yourusername/portfolio',
    featured: false,
    stars: 33,
    order: 6
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to MongoDB...');

    await Project.deleteMany({});
    console.log('Cleared existing projects...');

    await Project.insertMany(sampleProjects);
    console.log(`✅ Seeded ${sampleProjects.length} projects successfully!`);

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedDB();
