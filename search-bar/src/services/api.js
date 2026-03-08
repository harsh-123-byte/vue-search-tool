// Function for simulating the API calls
export async function fetchResults(query) {
  // using promise to get behaviour like Actual API calling
  return new Promise((resolve) => {
    setTimeout(() => {
      // for network latency
      //Dummy Data's which API would normally return.
      const data = [
        {
          id: 1,
          title: "Vue.js Guide",
          snippet: "Learn Vue fundamentals",
          description:
            "Detailed guide about Vue components, reactivity and ecosystem",
        },

        {
          id: 2,
          title: "JavaScript Basics",
          snippet: "Understanding JS concepts",
          description: "Deep dive into closures, promises, async programming",
        },

        {
          id: 3,
          title: "Frontend Development",
          snippet: "HTML CSS JS",
          description: "Complete frontend roadmap including modern tools",
        },

        {
          id: 4,
          title: "Responsive Web Design",
          snippet: "Mobile friendly UI",
          description:
            "Learn how to build responsive websites using CSS Flexbox and Grid",
        },
        {
          id: 5,
          title: "REST API Development",
          snippet: "Client server communication",
          description: "How to design scalable REST APIs using HTTP methods",
        },

        {
          id: 6,
          title: "Artificial Intelligence Basics",
          snippet: "Introduction to AI",
          description:
            "Overview of artificial intelligence and how machines simulate human intelligence",
        },

        {
          id: 7,
          title: "Machine Learning Fundamentals",
          snippet: "ML algorithms overview",
          description:
            "Understanding supervised and unsupervised learning algorithms",
        },

        {
          id: 8,
          title: "Deep Learning Explained",
          snippet: "Neural networks",
          description:
            "Introduction to deep neural networks and how they power modern AI systems",
        },
        {
          id: 11,
          title: "Personal Finance Basics",
          snippet: "Managing your money",
          description:
            "Learn budgeting, saving and financial planning techniques",
        },

        {
          id: 12,
          title: "Stock Market Introduction",
          snippet: "Understanding stocks",
          description:
            "Basics of stock market investing and trading strategies",
        },

        {
          id: 13,
          title: "FinTech Innovations",
          snippet: "Technology in finance",
          description: "How technology is transforming financial services",
        },

        {
          id: 14,
          title: "Cryptocurrency and Blockchain",
          snippet: "Digital assets",
          description:
            "Understanding blockchain technology and cryptocurrencies",
        },
      ];
      // Now Filtering the data on the basis of the search query.
      const filtered = data.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()),
      );
      //return the result
      resolve(filtered);
    }, 600); // providing 600 ms delay,so that the loader component is showed.
  });
}
