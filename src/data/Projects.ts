export type ProjectCategory = "Full Stack" | "Mobile" | "Frontend";

export interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Keep-In-Touch",
    category: "Mobile",
    description:
      "A real-time messaging application with authentication, messaging, calling, notifications, and status updates.",
    technologies: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Firebase",
    ],
    features: [
      "Developed responsive mobile interfaces using React Native",
      "Built RESTful APIs using Node.js and Express.js",
      "Integrated MongoDB using Mongoose",
      "Implemented authentication and user management",
      "Integrated Firebase Cloud Messaging for push notifications",
      "Worked on calling and notification functionality",
      "Optimized API performance and handled error responses",
      "Collaborated using Git and GitHub",
    ],
    githubUrl: "",
  },

  {
    title: "Everest Canteen Application",
    category: "Mobile",
    description:
      "A canteen management mobile application with authentication, role-based access, and backend API integration.",
    technologies: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    features: [
      "Developed Login and Registration modules",
      "Created reusable UI components",
      "Connected frontend with backend APIs",
      "Implemented role-based navigation",
      "Managed application state efficiently",
      "Performed API testing using Postman",
      "Used Git for version control",
    ],
    githubUrl:
      "https://github.com/shaik-mahammad-rafi01/everest-canteen-app.git",
  },
  {
    title: "Book Mart",
    category: "Frontend",
    description:
      "A responsive online bookstore with authentication, protected routes, book search, cart and wishlist management, and a polished editorial shopping experience.",
    technologies: [
      "React",
      "TypeScript",
      "React Router",
      "HTML5",
      "CSS3",
      "REST APIs",
      "MockAPI",
      "LocalStorage",
    ],
    features: [
      "Built a responsive bookstore interface using React and TypeScript",
      "Implemented protected routes and persistent login sessions using LocalStorage",
      "Integrated a REST API to fetch and display the book catalogue",
      "Added search functionality by book title and author",
      "Developed cart and wishlist management with quantity controls and order summary",
      "Created dedicated book detail pages with fallback data handling",
    ],
    githubUrl: "",
  },

  {
    title: "Taskora — Todo Management Application",
    category: "Full Stack",
    description:
      "A full-stack todo management application with a responsive React interface, RESTful APIs for creating, reading, updating and deleting tasks, and persistent storage in PostgreSQL.",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize",
      "Render",
      "Neon",
    ],
    features: [
      "Developed RESTful APIs for creating, reading, updating and deleting tasks",
      "Designed reusable React components and a responsive UI",
      "Connected the frontend to the backend using the native Fetch API",
      "Integrated PostgreSQL using Sequelize ORM for persistent storage",
      "Deployed the frontend and backend on Render with a Neon PostgreSQL database",
    ],

    githubUrl:
      "https://github.com/shaik-mahammad-rafi01/taskora-todo-application.git",
  },
];