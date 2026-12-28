// All the text on the site lives here. Edit, save and refresh.
// Keep the quotes and the commas between entries.
const SITE = {
  name: "Hassan Aman",
  intro: "Software engineer in Toronto, focused on computer graphics, simulation and developer tools. I'm completing a Master's in Computer Science at the University of Windsor.",
  email: "hassan.burki@hotmail.com",
  github: "https://github.com/for-loop9",
  location: "Toronto, Ontario",

  // To add a project: copy one block, change it, and put its picture in images/.
  projects: [
    {
      title: "Vlither",
      description: "A fast desktop client for Slither.io.",
      repo: "for-loop9/vlither", // shows the live GitHub star count
      stars: 40, // shown if GitHub can't be reached
      tech: "C, Vulkan",
      link: "https://github.com/for-loop9/vlither",
      image: "images/vlither.jpg",
      alt: "Vlither gameplay with several colourful snakes on a hex grid"
    },
    {
      title: "Pyslither",
      description: "A reinforcement learning environment with a C engine.",
      tech: "C, Python",
      link: "https://github.com/for-loop9/pyslither",
      image: "images/pyslither.jpg",
      alt: "Diagram of a snake agent sensing nearby food"
    },
    {
      title: "Eclipse",
      description: "Raytraced atmospheric scattering, built toward eclipse simulation.",
      tech: "C, in progress",
      link: "https://github.com/for-loop9/eclipse",
      image: "images/eclipse.jpg",
      alt: "Rendered Earth with a blue atmosphere, half in shadow",
      phoneCrop: "18% center" // optional: which part shows in the small phone picture
    },
    {
      title: "Mazetankers",
      description: "A 3D multiplayer tank game for up to 9 players.",
      tech: "Java, team of 5",
      link: "https://github.com/for-loop9/maze-tankers",
      image: "images/mazetankers.jpg",
      alt: "Low-poly 3D maze at night, ringed by trees"
    },
    {
      title: "K-means",
      description: "A step-by-step visualizer for K-means clustering.",
      tech: "C, GTK 4",
      link: "https://github.com/for-loop9/kmeans",
      image: "images/kmeans.jpg",
      alt: "K-means app showing colour-coded points joined to their cluster centres"
    }
  ],

  // "authors" and "link" are optional.
  research: [
    {
      status: "Published at ICSME 2026",
      title: "Typify: A Tool for Usage-driven Type Inference in Python",
      authors: "Hassan Aman, Ali Aman, Muhammad Asaduzzaman, Shaowei Wang, Jessica Chen",
      link: "https://arxiv.org/abs/2611.14879",
      linkText: "Read the paper on arXiv"
    },
    {
      status: "Submitted to ICPC 2027",
      title: "When Do LLMs Help? An Empirical Study of Fully Qualified Name Resolution"
    }
  ],

  teachingTitle: "Teaching at the University of Windsor",
  // Each row is ["left column", "right column"].
  teaching: [
    ["Sep to Dec 2026", "Graduate Assistant, C Programming. Ran in-person labs, supported students, graded and proctored."],
    ["May to Aug 2026", "Graduate Assistant, Operating Systems. Helped students understand OS fundamentals and the xv6 kernel."],
    ["Jan to Apr 2026", "Graduate Assistant, Computer Graphics. Taught 3D graphics concepts in live tutorials and office hours."],
    ["Sep to Dec 2025", "Graduate Assistant, Systems Programming. Supported students with C and Linux."],
    ["Jan to Apr 2025", "Teaching Assistant, Software Development. Taught 3D graphics in Java through labs and office hours."],
    ["Sep to Dec 2024", "Teaching Assistant, Systems Programming. Ran in-person labs on C and Linux."],
    ["May to Aug 2024", "Teaching Assistant, Operating Systems. Wrote tutorials introducing the course tools."]
  ],

  background: [
    ["2025 to 2027", "Master's in Computer Science, University of Windsor (in progress)"],
    ["2021 to 2025", "Bachelor's in Computer Science (Software Engineering), University of Windsor. 83% (3.7/4.0), with distinction."],
    ["Awards", "Dean's Honour Roll (2024, 2025), Bronze LEAD Medallion"],
    ["Languages", "C, C++, Python, Java"],
    ["Graphics", "Vulkan, OpenGL, WebGL, shaders"],
    ["Also", "Windows, Linux and Android development, networking, linear algebra, calculus"]
  ]
};
