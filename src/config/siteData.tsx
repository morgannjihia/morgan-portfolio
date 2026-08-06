/**
 * ============================================================
 *  SITE DATA — Your Portfolio Control Center
 * ============================================================
 *  This is the ONLY file you need to edit to update your website.
 *  Change text, swap images, add projects — all from right here!
 * ============================================================
 */

import React from 'react';

// ─────────────────────────────────────────────
// PROFILE & HERO SECTION
// ─────────────────────────────────────────────
export const profileData = {
  /** Your full name displayed as the giant headline */
  firstName: 'MORGAN',
  lastName: 'KAHARI',

  /** Short role label shown below the name */
  role: 'ICT Support · Networking',

  /** The paragraph description in the hero section */
  bio: 'ICT Level 6 student with hands-on experience in hardware troubleshooting, LAN configuration, OS deployment, and end-user IT support. Based in Kenya, ready to contribute from day one.',

  /** Path to your profile picture. Drop a new photo in public/assets/images/ and update the filename here */
  profileImage: '/assets/images/app-logo.jpeg',

  /** Path to your CV PDF. Drop it in the public/ folder and update the filename here */
  cvPath: '/Morgan_Kahari_CV.pdf',

  /** The floating badge text on your profile photo */
  statusBadge: 'Open to Work',

  /** The floating badge top-left of your profile photo */
  levelBadge: 'ICT Level 6',
};

// ─────────────────────────────────────────────
// CONTACT DETAILS & SOCIAL LINKS
// ─────────────────────────────────────────────
export const contactData = {
  email: 'morgankahari1@gmail.com',
  location: 'Nairobi, Kenya',
  /** Paste your full LinkedIn profile URL below */
  linkedin: 'https://www.linkedin.com/in/morgan-kahari-444310415/',
  /** Paste your full GitHub profile URL below */
  github: 'https://github.com/morgannjihia',
  tagline: "I'm open to ICT support roles, networking positions, and internship opportunities. Feel free to reach out using the form or through my direct contacts below.",
};

// ─────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────
// To add a new project: copy one block below, paste it after the last one,
// and fill in your details. The website will automatically add it to the list!
export const projects = [
  {
    id: 'computer-maintenance',
    number: '01',
    title: 'Computer Maintenance & Repair',
    description: 'Diagnosed and resolved hardware faults on desktop and laptop units — covering RAM, HDD, PSU, and peripheral issues.',
    expandedDescription: `Performed systematic hardware diagnostics on desktop and laptop units. Tasks included cleaning dust buildup, replacing thermal paste, testing RAM modules, diagnosing hard drive health via S.M.A.R.T. data, and isolating PSU faults. Documented each fault and resolution step for future reference.`,
    tags: ['Hardware', 'Diagnostics', 'Repair'],
    year: '2025',
    images: [
      '/assets/images/Hardware.jpg',
      '/assets/images/lan_setup_2.jpg',
    ],
    videos: [],
    link: '',
  },
  {
    id: 'lan-setup',
    number: '02',
    title: 'LAN Setup — Practice Lab',
    description: 'Designed and configured a small office LAN from scratch — cable runs, switch setup, DHCP, and end-to-end connectivity testing.',
    expandedDescription: `Built a functional LAN in a practice lab environment. Planned IP addressing scheme, crimped Cat5e patch cables, configured an unmanaged switch, assigned static IPs to key devices, and verified connectivity using ping and traceroute. Documented the network diagram and IP register.`,
    tags: ['Networking', 'LAN', 'Cisco'],
    year: '2025',
    images: [
      '/assets/images/lan_setup.jpg',
      '/assets/images/lan_setup_2.jpg',
    ],
    videos: [],
    link: '',
  },
  {
    id: 'os-installation',
    number: '03',
    title: 'OS Installation',
    description: 'Performed clean installations of Windows 10/11 and Ubuntu — partitioning, driver setup, and post-install configuration.',
    expandedDescription: `Carried out clean OS installations on physical hardware. For Windows: created bootable USB media, configured BIOS boot order, handled disk partitioning (MBR and GPT), installed chipset/GPU/NIC drivers, and applied Windows Update. For Ubuntu: dual-boot configuration with GRUB, filesystem setup, and package manager basics.`,
    tags: ['Windows', 'Ubuntu', 'Deployment'],
    year: '2025',
    images: [
      '/assets/images/os_installation.jpg',
      '/assets/images/lan_setup_2.jpg',
    ],
    videos: [],
    link: '',
  },
  {
    id: 'software-installation',
    number: '04',
    title: 'Software Installation',
    description: 'Deployed productivity software, antivirus tools, and utility applications across Windows workstations.',
    expandedDescription: `Installed and configured standard software stacks on Windows workstations — Microsoft 365, antivirus clients, PDF tools, and browser profiles. Handled license activation, user account configuration, and verified application functionality post-install. Documented software inventory for each machine.`,
    tags: ['Windows', 'M365', 'Deployment'],
    year: '2025',
    images: [
      '/assets/images/software_deploy.jpg',
      '/assets/images/lan_setup_2.jpg',
    ],
    videos: [],
    link: '',
  },
  {
    id: 'web-dev-preview',
    number: '05',
    title: 'Web Dev Preview',
    description: 'A front-end web development project showcasing HTML, CSS, JavaScript, and React skills.',
    expandedDescription: `A web development project demonstrating front-end skills including responsive layout, interactive UI components, and modern design practices.`,
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    year: '2026',
    images: [
      '/assets/images/web_dev_preview.jpg',
      '/assets/images/app-logo.jpeg',
    ],
    videos: [],
    link: 'https://casoadvent.netlify.app/',
  },
];

// ─────────────────────────────────────────────
// SKILLSc
// ─────────────────────────────────────────────
// colSpan controls how wide the card is on the grid.
// 'col-span-2' = wide card, 'col-span-1' = narrow card
// The grid has 4 columns on desktop and 2 on mobile.
export const skills = [
  {
    id: 'networking',
    title: 'Networking Fundamentals',
    description: 'TCP/IP, DNS, DHCP, subnetting, and OSI model — solid grounding in how networks function at every layer.',
    colSpan: 'col-span-2',
    tag: 'Core',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>
        <path d="M12 7v4M8.5 17.5l3-2.5M15.5 17.5l-3-2.5"/>
      </svg>
    ),
  },
  {
    id: 'router',
    title: 'Router & Switch Config',
    description: 'Cisco IOS CLI — VLAN setup, trunk ports, static routing, and basic ACL configuration.',
    colSpan: 'col-span-1',
    tag: undefined,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="9" width="20" height="6" rx="2"/>
        <path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01"/>
        <path d="M8 9V7a2 2 0 0 1 4 0v2M12 15v2a2 2 0 0 0 4 0v-2"/>
      </svg>
    ),
  },
  {
    id: 'os',
    title: 'OS Installation & Config',
    description: 'Windows 10/11 and Ubuntu — clean installs, driver setup, and post-install configuration.',
    colSpan: 'col-span-1',
    tag: undefined,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    id: 'hardware',
    title: 'Hardware Troubleshooting',
    description: 'Diagnostic and repair of desktops, laptops — RAM, HDD, PSU, and component-level fault isolation.',
    colSpan: 'col-span-1',
    tag: undefined,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2"/>
        <rect x="9" y="9" width="6" height="6"/>
        <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>
      </svg>
    ),
  },
  {
    id: 'software',
    title: 'Software Installation',
    description: 'Deploying productivity suites, antivirus, and line-of-business applications across Windows environments.',
    colSpan: 'col-span-1',
    tag: undefined,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="10" y1="13" x2="14" y2="13"/>
        <line x1="10" y1="17" x2="14" y2="17"/>
      </svg>
    ),
  },
  {
    id: 'lan',
    title: 'LAN Setup',
    description: 'End-to-end small office network setup — cable runs, switch configuration, IP addressing, and connectivity testing.',
    colSpan: 'col-span-2',
    tag: 'Lab',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="5" height="5" rx="1"/>
        <rect x="17" y="2" width="5" height="5" rx="1"/>
        <rect x="2" y="17" width="5" height="5" rx="1"/>
        <rect x="17" y="17" width="5" height="5" rx="1"/>
        <path d="M7 4.5h10M4.5 7v10M19.5 7v10M7 19.5h10"/>
        <circle cx="12" cy="12" r="2"/>
      </svg>
    ),
  },
  {
    id: 'cyber',
    title: 'Cybersecurity Basics',
    description: 'Threat awareness, password policy, firewall fundamentals, and safe browsing practices for end users.',
    colSpan: 'col-span-2',
    tag: undefined,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
  },
  {
    id: 'support',
    title: 'IT Support & Help Desk',
    description: 'First-line troubleshooting, user onboarding, ticket documentation, and clear technical communication.',
    colSpan: 'col-span-2',
    tag: 'Active',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
  },
    {
      id: 'junior-web-dev',
      title: 'Junior Web Development',
      description: 'Foundational front‑end development with HTML, CSS, JavaScript, and React basics.',
      colSpan: 'col-span-1',
      tag: 'Junior',
      /** Paste your deployed URL here when ready, e.g. 'https://your-site.vercel.app' */
      link: '', // ← add your URL here later
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l9 4-9 4-9-4 9-4z" />
          <path d="M12 22V10" />
          <path d="M5 12l7 4 7-4" />
        </svg>
      ),
    },
];

// ─────────────────────────────────────────────
// EXPERIENCE & EDUCATION
// ─────────────────────────────────────────────
export const experienceHeader = {
  sectionTag: 'Background',
  titleLine1: 'Experience',
  titleLine2: '& Education.',
  description: 'Formal ICT training combined with hands-on lab work and ongoing self-study in networking and systems administration. I focus on building practical skills — configuring hardware, deploying software stacks, and troubleshooting real systems — alongside my coursework',
  highlightsTitle: 'Quick Summary',
  highlights: [
    'Level 6 ICT Diploma Student',
    'Hospital IT Attachment (MNTRH)',
    'Hardware, LAN & OS Deployment',
  ],
};

export const experience = [
  {
    id: 'education',
    type: 'Current · Education',
    dotColor: 'bg-primary animate-pulse',
    title: 'ICT Level 6',
    /** Replace with your actual institution name */
    institution: 'Nationa Youth Service Engineering Institute',
    /** Replace with your actual start date e.g. 'Jan 2024' */
    startDate: '2024',
    status: 'In Progress',
    statusStyle: 'glass-panel-strong text-primary',
    tags: ['Networking', 'Hardware', 'OS Admin', 'IT Support', 'Cybersecurity Basics'],
    bullets: [],
  },
  {
    id: 'attachment-mntrh',
    type: 'Attachment · IT Support',
    dotColor: 'bg-emerald-400',
    title: 'IT Support Attachment',
    institution: 'MNTRH — ICT Department',
    startDate: 'Jan 2025 – Apr 2025',
    status: 'Completed',
    statusStyle: 'glass-panel text-emerald-400 border-emerald-400/20',
    tags: ['IT Support', 'Networking', 'Hardware', 'Help Desk', 'Printer Setup'],
    bullets: [
      'Assisted with troubleshooting hospital workstation and hardware issues',
      'Supported LAN network configuration and printer setup for staff',
      'Provided first-line IT helpdesk support and user account assistance',
      'Handled OS deployments and software installation across hospital departments',
    ],
    images: [],
    videos: [],
  },
  {
    id: 'lab-work',
    type: 'Hands-On · Lab Work',
    dotColor: 'bg-accent/60',
    title: 'ICT Lab Practice',
    institution: 'Self-directed lab projects alongside coursework',
    startDate: '',
    status: 'Ongoing',
    statusStyle: 'glass-panel text-muted-foreground',
    tags: [],
    bullets: [
      'Configured LAN using managed and unmanaged switches',
      'Installed and configured Windows 10/11 and Ubuntu on physical hardware',
      'Diagnosed and repaired hardware faults across desktop and laptop units',
      'Deployed standard software stacks on Windows workstations',
    ],
  },
  {
    id: 'self-study',
    type: 'Self-Study · Ongoing',
    dotColor: 'bg-muted-foreground/40',
    title: 'Cisco Networking & Linux Administration',
    institution: 'Cisco Packet Tracer simulations, Linux CLI practice, online coursework',
    startDate: '',
    status: '',
    statusStyle: '',
    tags: ['Packet Tracer', 'Linux CLI', 'VLAN', 'Subnetting', 'TCP/IP'],
    bullets: [],
  },
];

// ─────────────────────────────────────────────
// TESTIMONIALS & RECOMMENDATIONS
// ─────────────────────────────────────────────
export const testimonialsHeader = {
  sectionTag: 'Social Proof',
  titleLine1: 'Recommendations',
  titleLine2: '& Endorsements.',
  description: 'Feedback and testimonials from instructors, lab coordinators, and peers on my technical work, problem solving, and work ethic.',
};

export const testimonials = [
  {
    id: 'instructor-1',
    quote: 'Morgan demonstrates exceptional dedication during practical ICT lab sessions. His attention to detail in hardware fault diagnosis and network cabling is outstanding.',
    author: 'ICT Department Instructor',
    role: 'Senior Instructor',
    organization: 'NYS Engineering Institute',
    relationship: 'Instructor',
    rating: 5,
    avatar: '', // Drop an image path here e.g. '/assets/images/testimonials/avatar1.jpg'
    linkedin: '', // Optional: LinkedIn profile URL e.g. 'https://linkedin.com/in/username'
    contact: 'instructor@nys.ac.ke',  // Optional: Email or phone number e.g. 'instructor@nys.ac.ke'
  },
  {
    id: 'lab-lead-1',
    quote: 'During our LAN setup and router configuration exercises, Morgan showed strong technical discipline and a methodical approach to troubleshooting network issues.',
    author: 'Lab Coordinator',
    role: 'Network Lab Supervisor',
    organization: 'ICT Training Center',
    relationship: 'Supervisor',
    rating: 5,
    avatar: '',
    linkedin: '',
    contact: '',
  },
  {
    id: 'peer-1',
    quote: 'A reliable team player who stays until the problem is completely fixed. Morgan helped configure workstation OS deployments cleanly and efficiently.',
    author: 'Lab Team Member',
    role: 'ICT Level 6 Peer',
    organization: 'KIBT / NYS',
    relationship: 'Colleague',
    rating: 5,
    avatar: '/assets/images/app-logo.jpeg',
    linkedin: 'https://www.linkedin.com/feed/',
    contact: 'morgankahari1@gmail.com',
  },
];

