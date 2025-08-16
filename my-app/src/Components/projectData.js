// Project data - Easy to update and manage
export const projectData = [
  {
    title: "React Calculator",
    description:
      "A fully functional calculator built with React, featuring basic arithmetic operations, clear functionality, and responsive design",
    image: "/react-calculator.png",
    category: "react",
    technologies: ["React", "JavaScript", "CSS3", "HTML5"],
    liveDemo: "https://github.com/MdAwais343/ReactCalculator",
    githubRepo: "https://github.com/MdAwais343/ReactCalculator",
    featured: true,
  },
  {
    title: "Text Structure App",
    description:
      "A React application for analyzing and structuring text content with modern UI and interactive features",
    image: "/textstruct.png",
    category: "react",
    technologies: ["React", "JavaScript", "CSS3", "HTML5"],
    liveDemo:
      "textstruct308-i4wqs4mpm-muhammad-awais-projects-1f137308.vercel.app",
    githubRepo: "https://github.com/MdAwais343/textstruct",
    featured: true,
  },
  {
    title: "News Update App",
    description:
      "A news application that fetches and displays current news updates with a clean, user-friendly interface",
    image: "/news-update.png",
    category: "react",
    technologies: ["React", "JavaScript", "News API", "CSS3"],
    liveDemo: "https://mdawais343.github.io/NewsUpdate/",
    githubRepo: "https://github.com/MdAwais343/NewsUpdate",
    featured: true,
  },
  {
    title: "My Notebook",
    description:
      "A full-stack notebook application with user authentication, CRUD operations, and a modern responsive design",
    image: "/my-notebook.png",
    category: "fullstack",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveDemo: "https://my-notebook-app.netlify.app",
    githubRepo: "https://github.com/MdAwais343/my-notebook",
    featured: true,
  },
  {
    title: "Backend API",
    description:
      "RESTful API backend for the notebook application with user authentication, data persistence, and secure endpoints",
    image: "/backend-api.jpg",
    category: "backend",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    liveDemo: "https://github.com/MdAwais343/BackEnd",
    githubRepo: "https://github.com/MdAwais343/BackEnd",
    featured: false,
  },
];

// Categories for filtering
export const categories = [
  { id: "all", name: "All Projects" },
  { id: "react", name: "React Apps" },
  { id: "fullstack", name: "Full Stack" },
  { id: "backend", name: "Backend" },
];

// How to add a new project:
/*
1. Add your project image to the public folder
2. Add a new object to the projectData array above
3. Update the liveDemo and githubRepo URLs with your actual links
4. Choose appropriate technologies and category
5. Set featured: true if you want it highlighted
*/
