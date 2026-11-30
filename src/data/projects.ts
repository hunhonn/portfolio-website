export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  description: string[];
  tags: string[];
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
  slug: "enhancing-intelligent-cleaning-robots",
  index: "01",
  title: "Enhancing Intelligent Cleaning Robots",
  category: "University Capstone",
  period: "Aug 2024 – May 2025",
  summary:
    "Designing customised software and hardware for autonomous robots at Changi Airport to execute spot cleaning alongside concurrent coverage cleaning.",
  description: [
    "A university capstone project which aims to design a robot capable of performing spot cleaning in Changi Airport while performing concurrent coverage cleaning using customised software and hardware.",
  ],
  tags: ["CAPSTONE", "ROBOTICS", "UI/UX"],
  links: [
    { label: "VIEW WEBSITE", url: "https://capstoneshowcase.sutd.edu.sg/2025/project/cag_enhncg-intel-cleang-robots/" }, // TODO: replace with your capstone website link
    { label: "VIEW REPOSITORY", url: "https://github.com/hunhonn/Kepstone_Experimental_Robot" },
  ],
  },
  {
    slug: "open-malaysian-rail-information",
    index: "02",
    title: "Open Malaysian Rail Information",
    category: "Personal Project",
    period: "Jul 2024 – Dec 2024",
    summary:
      "Curating public Malaysian rail datasets, APIs, and a live disruption monitor for RapidKL and KTM networks to support transit transparency and research.",
    description: [
      "A passion project that involves collecting and curating online data on Malaysian Railways such as RapidKL and KTM, making it publicly accessible through repositories and APIs that I manage. I aim to support transparency, research, and innovation in the rail industry by streamlining access to this information. This project also encompasses a website that monitors rail disruptions across the Malaysian rapid transit system.",
    ],
    tags: ["OPEN DATA", "TRANSIT", "APIs"],
    links: [
      { label: "VIEW REPOSITORY", url: "https://github.com/hunhonn/MyRapid-Service-Status-API" },
    ],
  },
  {
    slug: "da-bao",
    index: "03",
    title: "da&bao",
    category: "Social Entrepreneurship",
    period: "Oct 2021 – Jun 2025",
    summary:
      "A campus-wide circular economy initiative eliminating single-use plastics through IoT-enabled reusable container lockers, a Telegram bot, and trust-based return workflows.",
    description: [
      "Da&Bao is an environmental sustainability project to eliminate single-use plastics by creating a circular economy of reusable containers in eateries. Initially funded by JP Morgan Chase, Da&Bao has been supported by the SUTD sustainability committee since 2023. The project uses Internet of Things (IoT) technology on campus, integrating all patrons through a locker and a Telegram bot that dispenses takeaway containers. Users are required to return the borrowed containers to tray return areas for washing.",
    ],
    tags: ["IoT", "SUSTAINABILITY", "BOT"],
  },
  {
    slug: "illuminate-darkness",
    index: "04",
    title: "Illuminate Darkness",
    category: "University Assignment",
    period: "Jan 2022 – Apr 2022",
    summary:
      "A JTC-nominated data-driven lighting installation for Changi Business Park, pairing a physical prototype with a 1:1 Unity virtual twin synced via FTP.",
    description: [
      "As part of an intra-university competition by JTC, Illuminate Darkness aims to create aesthetic lighting at Changi Business Park using data-driven methods. The project included a fully physical and 1:1 virtual prototype to immerse users. It featured luminous floor panels, a programmable orb, and creatively positioned lighting. The project was nominated for the JTC Awards to be installed in the area. The physical prototype communicated with its virtual counterpart, built in Unity, using File-Transfer-Protocol, enabling synchronized light shows in both environments.",
    ],
    tags: ["IoT", "PROTOTYPING", "DATA-DRIVEN"],
  },
  {
    slug: "kastam",
    index: "05",
    title: "kastam",
    category: "University Assignment",
    period: "May 2023 – Aug 2023",
    summary:
      "An RShiny border simulator game built on M/M/1 queuing theory and an AWS MySQL backend, featuring 4 difficulty tiers and 216 distinct user actions.",
    description: [
      "Kastam is a border simulator game developed as an assignment for the 40.014 Engineering Systems Architecture module. It was designed to educate users on the importance of understanding queuing systems, leveraging M/M/1 queuing theory. The game was built using RShiny, with interactive components created using ShinyJS to incorporate JavaScript. It is fully integrated with an Amazon Web Services MySQL database to store user and leaderboard data. The game features four levels of increasing difficulty, accounting for 216 different user actions.",
    ],
    tags: ["RSHINY", "QUEUING THEORY", "JS"],
    links: [
      { label: "VIEW WEBSITE", url: "https://www.sutd.edu.sg/esd/student-project-listing/kastam/" },
    ],
  },
  {
    slug: "predicting-lightning-strikes",
    index: "06",
    title: "Predicting Lightning Strikes for ASEAN Airports",
    category: "University Assignment",
    period: "Mar 2023 – Apr 2023",
    summary:
      "Forecasting lightning strikes near ASEAN airports for the Aviation Studies Institute using SQL, Selenium weather scraping, Tableau, and logistic regression.",
    description: [
      "For the 40.011 Data and Business Analytics module, I was tasked by the Aviation Studies Institute to predict lightning strikes near ASEAN airports using Machine Learning. Utilizing a dataset from Vaisala in SQL, I also scraped weather data from Don Mueang International Airport using Selenium to enhance the predictive model. Tableau was employed for data visualization to elucidate lightning trends around ASEAN airports. The best-performing model was a binary logistic regression, aligning with Occam’s Razor for its simplicity and effectiveness.",
    ],
    tags: ["MACHINE LEARNING", "SQL", "TABLEAU"],
  },
];
