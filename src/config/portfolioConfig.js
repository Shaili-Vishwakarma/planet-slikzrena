/**
 * Centralized configuration for Planet Slikzrena Portfolio
 * Easily update profile information, links, and navigation items here.
 */

export const PORTFOLIO_CONFIG = {
  brand: {
    title: "SHAILI VISHWAKARMA",
    tagline: "Expedition Portfolio",
  },
  pilot: {
    eyebrow: "MEET THE PILOT",
    cockpitEyebrow: "THE PILOT",
    firstName: "SHAILI",
    lastName: "VISHWAKARMA",
    badge: "/",
    discipline: "IT Engineering Student",
    roles: "Full Stack Developer | AI/ML Engineer",
    missionStatement: "Building Technology for a Smarter, More Meaningful Tomorrow.",
    cta: {
      primary: {
        label: "Explore Projects",
        target: "#projects",
      },
      secondary: {
        label: "Resume",
        target: "#resume",
        download: "Shaili_Vishwakarma_Resume.pdf",
      },
    },
  },
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Shaili-Vishwakarma",
      icon: "github",
      ariaLabel: "Visit Shaili's GitHub Profile",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/shaili-vishwakarma-772b53323",
      icon: "linkedin",
      ariaLabel: "Connect with Shaili on LinkedIn",
    },
    {
      name: "Email",
      url: "mailto:shailivish7071@gmail.com",
      icon: "mail",
      ariaLabel: "Send an Email to Shaili",
    },
  ],
  topNavLinks: [
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "contact", label: "Contact", href: "#contact", isPill: true, icon: "arrow-up-right" },
  ],
  verticalNavItems: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ],
  videoConfig: {
    src: "/clip.mp4",
    // 8.5x viewport height provides a slower, cinematic and deliberate scroll pace
    scrollHeightMultiplier: 8.5,

    // Stage 1: Space approach flight (0.00 to 0.40 scroll progress -> 0.0s to 14.45s video)
    // Stage 2: Cockpit Hold Zone (0.40 to 0.58 scroll progress)
    cockpitZoneStartProgress: 0.40,
    cockpitZoneEndProgress: 0.58,
    cockpitHoldVideoTime: 14.45,

    // Stage 3: Landing & hero approach (0.58 to 0.74 scroll progress -> 14.45s to 21.9s video)
    heroApproachEndProgress: 0.74,

    // Stage 4: Final hero hold frame (0.74 to 1.00 scroll progress)
    // UI reveals smoothly between 0.74 and 0.84, remaining in full view before transition
    holdFrameTime: 21.9,
    uiRevealStartProgress: 0.74,
    uiRevealEndProgress: 0.84,
  },
};
