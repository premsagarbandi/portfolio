// Fallback content. Once you save from the admin toolbar, MySQL becomes the source of truth.
export default {
  brand: 'Prem Sagar',
  status: 'Open to opportunities',
  hero: {
    role: 'JAVA BACKEND DEVELOPER',
    title: 'Building reliable backend systems.',
    intro:
      'I build clean, maintainable backend applications with Java, Spring Boot, REST APIs, databases and microservices — while continuously expanding my frontend skills.',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    code: 'public class Backend {\n\n  private final\n  SpringBoot app;\n\n  public API response() {\n    return build();\n  }\n}',
    caption: 'clean · scalable · maintainable',
    photo: 'https://premsagarbandi.github.io/portfolio/assets/profile.jpg',
    name: 'Prem Sagar Bandi',
    subtitle: 'Java Backend Developer',
  },
  about: {
    label: '01 / ABOUT ME',
    title: 'Backend-focused. Always learning.',
    paragraphs: [
      'I’m a Java Backend Developer with hands-on experience building RESTful APIs and database-driven applications using Java, Spring Boot, Spring Data JPA, Hibernate, and MySQL.',
      'My foundation includes Core Java, OOP, Collections, exception handling, multithreading, Java 8 features, MVC architecture, CRUD operations, DTOs, entity mapping, validation and API testing.',
      'I’m also expanding my frontend skills with HTML, CSS, JavaScript and React. I enjoy solving real development problems and learning from experienced engineers.',
    ],
    stats: [
      { value: '7+', label: 'REST endpoints tested' },
      { value: '4', label: 'E-commerce modules' },
      { value: '20+', label: 'Java classes with Streams' },
    ],
  },
  skills: {
    label: '02 / TECH STACK',
    title: 'Tools I work with.',
    intro: 'A practical stack focused on backend development, APIs and database-driven applications.',
    groups: [
      { title: 'Backend', desc: 'Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate ORM, JDBC, Servlets, JSP, RESTful Web Services.', tags: ['Java', 'Spring Boot', 'JPA', 'Hibernate', 'REST'] },
      { title: 'Microservices', desc: 'Building independent services and connecting them through a microservices architecture.', tags: ['Spring Cloud', 'Eureka', 'Service Discovery'] },
      { title: 'Databases', desc: 'Working with relational and document databases for application persistence and API-driven systems.', tags: ['MySQL', 'MongoDB', 'SQL'] },
      { title: 'Frontend', desc: 'Growing frontend capabilities to understand and build complete web application experiences.', tags: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
      { title: 'Development', desc: 'Tools and practices used for coding, version control, build management and API testing.', tags: ['Git', 'GitHub', 'Maven', 'Postman', 'Eclipse'] },
      { title: 'Core Concepts', desc: 'Strong foundation in OOP, collections, exception handling, multithreading, MVC and layered architecture.', tags: ['OOP', 'Collections', 'Validation', 'DTOs'] },
    ],
  },
  projects: {
    label: '03 / SELECTED WORK',
    title: 'Projects that solve real problems.',
    intro: 'From e-commerce APIs to a microservices-based hospital platform, I focus on practical backend engineering.',
    items: [
      { tag: 'CURRENT PROJECT · MICROSERVICES · HEALTHCARE', title: 'MedSync', desc: 'A hospital management system built using microservices, focused on modular healthcare operations and service-based backend development.', bullets: ['Patient Management', 'Bed Management', 'Appointment Management', 'Staff Management'], stack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'Database'], link: '' },
      { tag: 'E-COMMERCE · MICROSERVICES', title: 'E-Commerce Backend', desc: 'Backend application with REST APIs for Users, Products, Addresses and Orders, structured using layered architecture.', bullets: ['Microservices with Spring Cloud & Eureka', 'DTOs and entity mapping', 'CRUD, validation & centralized exceptions', '7+ API endpoints tested with Postman'], stack: ['Spring Boot', 'JPA', 'Hibernate', 'MySQL'], link: '' },
      { tag: 'ORDER PROCESSING · REST', title: 'Order Management System', desc: 'Database-driven backend for Orders, Customers and Products with independent services and business logic.', bullets: ['7+ REST API endpoints', '3 core CRUD modules', '10+ input validation rules', 'Java Collections & Streams across 20+ classes'], stack: ['Java', 'Spring Boot', 'MySQL', 'Postman'], link: '' },
    ],
  },
  education: {
    label: '04 / EDUCATION',
    items: [
      { years: '2022 — 2026', degree: 'B.TECH', title: 'Electronics & Communication Engineering', school: 'Lenora College of Engineering and Technology · JNTUK, Rampachodavaram' },
      { years: '2018 — 2021', degree: 'DIPLOMA', title: 'Electronics & Communication Engineering', school: 'Aditya College of Engineering and Technology · SBTET, Surampalem' },
    ],
    certsLabel: 'CERTIFICATIONS',
    certs: [
      { year: '2025–26', title: 'Hands-on Java Online Course', issuer: 'Frontlines EduTech Private Limited' },
      { year: '2026', title: 'Advanced Java, Spring Boot & Microservices', issuer: 'Frontlines EduTech Private Limited' },
    ],
  },
  contact: {
    label: '05 / CONTACT',
    title: 'Let’s build something useful together.',
    intro: 'Interested in backend development, APIs, microservices or learning opportunities? Feel free to reach out.',
    links: [
      { label: 'Email', value: 'premsagarbandi.dev@gmail.com', href: 'mailto:premsagarbandi.dev@gmail.com' },
      { label: 'Phone', value: '+91 9381464547', href: 'tel:+919381464547' },
      { label: 'LinkedIn', value: 'View Profile', href: 'https://www.linkedin.com/in/prem-sagar-bandi-7ba97618b' },
      { label: 'GitHub', value: 'View Projects', href: 'https://github.com/premsagarbandi?tab=repositories' },
    ],
  },
  footer: '© 2026 Prem Sagar Bandi · Built with React, Spring Boot & MySQL',
}
