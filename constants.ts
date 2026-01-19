import { ExperienceItem, ProjectItem, SkillCategory, SocialLink, EducationItem } from './types';

export const RESUME_DATA = {
  name: "Mansi Laad",
  role: "Cross-Platform Software Developer",
  location: "Mumbai",
  tagline: "Building scalable, high-performance mobile & web applications.",
  about: "Cross-Platform Software Developer with 4+ years of experience building scalable, high-performance mobile and web applications, as well as SDKs, with prior experience leading a team. Proven ability to deliver production-ready solutions across multiple platforms, with a strong focus on quality, performance, and continuous learning.",
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "RGPV",
    degree: "B.Tech CSE",
    period: "07/2017 – 05/2021",
    gpa: "8.96 CGPA"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Swift", "JavaScript", "HTML5", "CSS3", "C++", "NodeJS", "MySQL"]
  },
  {
    title: "Libraries & Frameworks",
    skills: ["SwiftUI", "React JS", "React Native", "React Native tvOS", "Next.js", "AVFoundation", "Redux"]
  },
  {
    title: "Tools",
    skills: ["Git", "Visual Studio Code", "Xcode", "GITHUB", "Postman", "Android Studio"]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "RAW ENGINEERING PVT LTD",
    role: "Application Engineer",
    period: "04/2025 – Present",
    location: "Mumbai",
    highlights: [
      "Dynamic Theming: Developed JSON-driven UI theming runtime theme changes without code changes.",
      "Implemented dynamic view mapping for personalized home screens & flexible content placement via Screenmapper SDK.",
      "Integrated Gimbal APIs for location-based personalization and delivered key features including Live Activities with Dynamic Island, Blaze SDK, and Trail End Screens, ensuring timely delivery of tasks and improving user engagement.",
      "Adapted quickly to complex architectures, including single codebase, flavor-based apps, screen mapping systems, and component SDKs, contributing across app, component, and SDK layers."
    ]
  },
  {
    company: "TRAVELXP 4K | HD",
    role: "Frontend Developer / Team Lead",
    period: "03/2022 – 03/2025",
    location: "Mumbai",
    highlights: [
      "Apple TV Application Launch (Team Lead): Successfully launched the full-fledged first ever Travelxp Apple TV application, initially using ReactNativeTVOS & later with SwiftUI as the primary tech stack, with a strong focus on Apple TV’s focus engine to ensure smooth remote-based navigation.",
      "Encompasses a comprehensive range of features, including Custom Player, Auto Login, user authentication, show streaming, In-APP Purchase for seamless subscription management and payment processing.",
      "Integrated analytics tools for monitoring user engagement and behavior and incorporated bug tracking tools like RudderStack, WebEngage, Amplitude, Bugsnag & Sentry to enhance the app’s stability and performance.",
      "iOS App Development in SwiftUI (Team Lead): Developed a comprehensive iOS app from scratch in SwiftUI, featuring an OTT section with a Player, search, HLS video steaming, watchlist, and continue watching, along with flight, hotel, and holiday booking, subscription purchase, user signup, Navigation Architecture and payment integration Juspay & Stripe.",
      "Expertise in Deeplinking, application Architecture, Analytics, LazyLoad , Asynchronous Rendering Techniques, Push Notifications, MMVM architecture, Persistent data management, SPM, Cocoapods, Third party API Integration, ATT and IAP.",
      "Leadership and Team Collaboration: Effectively collaborated with junior developers and product team meeting key milestones and delivery dates, and demonstrating strong teamwork.",
      "App Store and Play Store Proficiency: Successfully navigated App Store and Play Store submission and approval processes, ensuring seamless deployment of apps - Android and iOS Deployment.",
      "Cross-Platform Maintenance, Enhancement Bug Fixes: Maintained apps on diverse platforms including mobile (iOS, Android), web smart TVs (Android TV, Mi TV, Fire TV).",
      "Codebase Optimization: Refactored codebase for structure readability, kept dependencies, libraries up-to-date.",
      "Bug Fixes Maintenance: Addressed issues, ensured app stability across platforms for uninterrupted user experience.",
      "OTT Product (Mobile App, TABLET, TV App and Web): Led a successful cross-platform redesign of the company’s OTT product, incorporating new features, revamped subscription, profile, booking sections and addressing minor bugs to enhance user experience. Collaborated closely with UI/UX designers, developers, and QA engineers, ensuring key milestones."
    ]
  },
  {
    company: "GENPACT HEADSTRONG CAPITAL MARKET",
    role: "UI Developer",
    period: "07/2021 – 02/2022",
    location: "Bangalore, Karnataka",
    highlights: [
      "Specialized training and development in Angular and JavaScript ecosystems."
    ]
  },
  {
    company: "INCLUZONE",
    role: "Software Engineering Intern",
    period: "12/2020 – 06/2021",
    location: "Mumbai",
    highlights: [
      "Created a internal web application from scratch featuring JWT authentication, RESTful APIs, and CRUD operations.",
      "Designed and implemented both frontend and backend components, delivering a user-friendly and secure dashboard."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Travelxp Apple TV",
    category: "TVOS Development",
    tech: ["SwiftUI", "React Native tvOS", "Focus Engine"],
    description: "Successfully launched the first-ever Travelxp Apple TV application. Features include Custom Player, Auto Login, show streaming, and In-APP Purchase. Utilized Apple TV’s focus engine for smooth remote-based navigation."
  },
  {
    title: "Travelxp iOS Super App",
    category: "Mobile Development",
    tech: ["SwiftUI", "MMVM", "SPM", "Juspay", "Stripe"],
    description: "Developed a comprehensive iOS app from scratch featuring OTT streaming, HLS video, and travel booking (flight, hotel, holiday). Implemented complex navigation, persistent data management, and third-party API integrations."
  },
  {
    title: "Dynamic Screenmapper SDK",
    category: "SDK Development",
    tech: ["JSON Architecture", "Swift", "Live Activities"],
    description: "Implemented dynamic view mapping for personalized home screens via Screenmapper SDK. Integrated Live Activities with Dynamic Island, Blaze SDK, and Trail End Screens for location-based personalization."
  },
  {
    title: "Cross-Platform OTT Redesign",
    category: "Product Revamp",
    tech: ["iOS", "Android", "Web", "Smart TV"],
    description: "Led a successful cross-platform redesign of the OTT product across Mobile, Tablet, TV, and Web. Revamped subscription, profile, and booking sections while optimizing codebase structure."
  }
];

export const SOCIALS: SocialLink[] = [
  { name: "Email", url: "mailto:19mansilaad@gmail.com", label: "19mansilaad@gmail.com" },
  { name: "LinkedIn", url: "https://linkedin.com/in/mansilaad", label: "linkedin/mansilaad" },
  { name: "GitHub", url: "https://www.linkedin.com/in/mansi-laad/", label: "github/mansilaad" },
  { name: "Phone", url: "tel:+919340076372", label: "+91 9340076372" }
];
