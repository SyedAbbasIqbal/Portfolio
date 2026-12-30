/* ✏️ EDIT THIS FILE to change skills, experience, projects and certifications.
   Hero and About text are edited directly in index.html. */
const PORTFOLIO = {
  // Typing animation words
  roles: ["Software Developer"],

  // Skills: cats = tabs it appears in. Optional icon: "assets/icons/java.svg" (otherwise initials show)
  skills: [
    { name: "Java", cats: ["Languages"] },
    { name: "SQL", cats: ["Languages", "Databases"] },
    { name: "JavaScript", cats: ["Languages", "Frontend"] },
    { name: "HTML", cats: ["Frontend"] },
    { name: "CSS", cats: ["Frontend"] },
    { name: "JSP", cats: ["Backend"] },
    { name: "Java Servlets", cats: ["Backend"] },
    { name: "JDBC", cats: ["Backend"] },
    { name: "Apache Tomcat", cats: ["Backend"] },
    { name: "MySQL", cats: ["Databases"] },
    { name: "Supabase", cats: ["Backend", "Databases"] },
    { name: "Git", cats: ["Tools & Concepts"] },
    { name: "GitHub", cats: ["Tools & Concepts"] },
    { name: "OOP", cats: ["Tools & Concepts"] },
    { name: "CRUD", cats: ["Tools & Concepts"] }
  ],

  experience: [{
    role: "Software Intern", company: "SkillRank Company", period: "Aug 2025 - Sep 2025", place: "Remote",
    tags: ["Java", "HTML", "CSS", "JavaScript", "MySQL", "Git"],
    points: [
      "Worked on Java-based web development tasks using HTML, CSS, JavaScript and MySQL.",
      "Implemented CRUD operations and backend database connectivity using MySQL.",
      "Used Git and GitHub for version control to track project changes."
    ]
  }],

  // repo / demo: paste links. Empty "" = that button is hidden.
  projects: [
    {
      title: "RailShare", subtitle: "Train Ticket Transfer System", kind: "Java web application",
      summary: "A web platform for transferring unused train tickets.",
      objective: "Let passengers transfer unused train tickets to others through a secure web platform.",
      highlights: ["Server-side validation for secure ticket transfers", "Admin monitoring to prevent unauthorized transactions", "Built with Servlets, JSP and MySQL"],
      flow: ["Browser", "JSP / Servlet", "JDBC", "MySQL (Tomcat)"],
      stack: ["HTML", "CSS", "JavaScript", "JSP", "Servlets", "MySQL", "Tomcat"],
      repo: "", demo: ""
    },
    {
      title: "BookKart", subtitle: "Digital Book Store Management System", kind: "Java web application",
      summary: "An online bookstore that manages book listings and database operations.",
      objective: "Manage book listings, shopping and billing in an online bookstore, following MVC architecture.",
      highlights: ["User authentication, shopping cart and billing with receipt generation", "Admin inventory management for books and stock (CRUD)", "MVC architecture"],
      flow: ["Browser", "Servlet (Controller)", "JDBC", "MySQL (Tomcat)"],
      stack: ["HTML", "CSS", "JavaScript", "Servlets", "JDBC", "MySQL", "Tomcat"],
      repo: "", demo: ""
    },
    {
      title: "FinNest", subtitle: "Expense Tracking System", kind: "Frontend app",
      summary: "A web-based expense tracker with login and expense reports.",
      objective: "Track personal expenses with secure user login and clear daily, weekly, monthly and yearly reports.",
      highlights: ["User authentication and CRUD operations", "Expense analytics: daily, weekly, monthly and yearly reports", "PDF/CSV report export and cloud-based data storage"],
      flow: ["Browser", "Supabase Auth", "Supabase Database", "PDF / CSV export"],
      stack: ["HTML", "CSS", "JavaScript", "Supabase"],
      repo: "", demo: ""
    }
  ],

  // Add only certificates you really hold. Empty list = section and menu link are hidden.
  // Format: { title: "Certificate name", issuer: "Organization, year" }
  certifications: []
};
