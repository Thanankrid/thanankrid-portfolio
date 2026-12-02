import { PortfolioData } from '../types/portfolio';

export const DEFAULT_ADMIN_HASH =
  '84f684829449d3aa58609b0d1677c6fa6dd23e11130755e509d0e699dac98521';

export const UI_LABELS = {
  en: {
    nav: {
      work: 'Work',
      skills: 'Skills',
      journey: 'Experience',
      contact: 'Contact',
      cmdHint: 'Menu',
    },
    hero: {
      ctaProjects: 'Selected Work',
      ctaCopyEmail: 'Copy Email',
      copied: 'Email copied',
      shortcutHint: 'Ctrl+K',
      lensesHeading: 'Focus Areas',
    },
    projects: {
      heading: 'Selected Work',
      subheading: 'Projects tested in communities, competitions, and hackathons.',
      filters: {
        all: 'All',
        'web-ui': 'Web & UX/UI',
        'iot-system': 'IoT & Systems',
        'ux-dataviz': 'Data Viz',
        hackathon: 'Hackathon',
        other: 'Other Works',
      },
      readCaseStudy: 'View details',
      githubBannerTitle: 'More code on GitHub',
      githubBannerDesc: 'Web projects, React components, and coursework repositories.',
      githubBannerBtn: 'github.com/Thanankrid',
      modal: {
        problem: 'Problem',
        approach: 'What I Did',
        outcome: 'Result',
        stack: 'Tools & Stack',
        links: 'Related Links & News',
        close: 'Close',
      },
    },
    skills: {
      heading: 'Skills & Tools',
      subheading: 'Tools I use to design, build, and connect systems.',
      filters: {
        all: 'All',
        frontend: 'Frontend & UX/UI',
        fullstack: 'Backend & Data',
        'iot-ai': 'IoT, Automation & AI',
      },
    },
    journey: {
      heading: 'Experience & Awards',
      subheading: 'Teaching assistance, student council finance, exchange, and competitions.',
      tabs: {
        experience: 'Experience',
        award: 'Awards',
        cert: 'Certificates',
      },
    },
    contact: {
      heading: "Let's work together",
      subheading:
        'Currently looking for a Software Developer (Frontend / Full-stack) or UX/UI internship.',
      directTitle: 'Direct Contact',
      copyEmail: 'Copy',
      copyPhone: 'Copy',
      copied: 'Copied to clipboard',
      formTitle: 'Send Email Directly',
      formHint: 'Your message goes straight to my Gmail inbox.',
      nameLabel: 'Name / Company',
      namePlaceholder: 'e.g. Somchai — Tech Team',
      emailLabel: 'Your Email (for reply)',
      emailPlaceholder: 'name@company.com',
      topicLabel: 'Topic',
      topics: ['Internship', 'Frontend / UX-UI Project', 'General'],
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      sendMailBtn: 'Send to Email',
      sendingBtn: 'Sending...',
      sentSuccess: 'Message sent! I will reply to your email soon.',
      sentError: 'Could not send right now. Please try opening your mail app or copying the text.',
      copyMsgBtn: 'Copy Text',
    },
    cmd: {
      placeholder: 'Search sections, projects, or actions...',
      sections: 'Sections',
      projects: 'Projects',
      preferences: 'Appearance & Language',
      actions: 'Actions',
      noResults: 'No results found.',
    },
    footer: {
      copyright: '© 2026 Thanankrid Chaichana',
      adminBtn: 'Admin',
    },
  },
  th: {
    nav: {
      work: 'ผลงาน',
      skills: 'ทักษะ',
      journey: 'ประสบการณ์',
      contact: 'ติดต่อ',
      cmdHint: 'เมนู',
    },
    hero: {
      ctaProjects: 'ดูผลงาน',
      ctaCopyEmail: 'คัดลอกอีเมล',
      copied: 'คัดลอกอีเมลแล้ว',
      shortcutHint: 'Ctrl+K',
      lensesHeading: 'งานที่ถนัด',
    },
    projects: {
      heading: 'ผลงานที่เคยทำ',
      subheading: 'โปรเจกต์ที่นำไปใช้งานและแข่งขันจริง กดที่การ์ดเพื่อดูรูปและรายละเอียด',
      filters: {
        all: 'ทั้งหมด',
        'web-ui': 'Web & UX/UI',
        'iot-system': 'IoT & ระบบ',
        'ux-dataviz': 'Data Viz',
        hackathon: 'Hackathon',
        other: 'ผลงานอื่นๆ',
      },
      readCaseStudy: 'ดูรายละเอียด',
      githubBannerTitle: 'ดูโค้ดเพิ่มเติมบน GitHub',
      githubBannerDesc: 'รวมโปรเจกต์เว็บ โค้ด React และงานในรายวิชา',
      githubBannerBtn: 'github.com/Thanankrid',
      modal: {
        problem: 'ปัญหาที่เจอ',
        approach: 'สิ่งที่ทำ',
        outcome: 'ผลลัพธ์',
        stack: 'เครื่องมือที่ใช้',
        links: 'ลิงก์ที่เกี่ยวข้อง / ข่าวต้นฉบับ',
        close: 'ปิด',
      },
    },
    skills: {
      heading: 'ทักษะและเครื่องมือ',
      subheading: 'เครื่องมือที่ใช้ทำงานจริงในแต่ละฝั่ง',
      filters: {
        all: 'ทั้งหมด',
        frontend: 'Frontend & UX/UI',
        fullstack: 'Backend & Data',
        'iot-ai': 'IoT, Automation & AI',
      },
    },
    journey: {
      heading: 'ประสบการณ์ & รางวัล',
      subheading: 'ผู้ช่วยสอน งานสโมสรนักศึกษา นักศึกษาแลกเปลี่ยน และเวทีแข่งขัน',
      tabs: {
        experience: 'ประสบการณ์',
        award: 'รางวัล',
        cert: 'ใบรับรอง',
      },
    },
    contact: {
      heading: 'ติดต่อพูดคุย',
      subheading:
        'กำลังมองหาที่ฝึกงานสาย Software Developer (Frontend / Full-stack) หรือ UX/UI ครับ',
      directTitle: 'ช่องทางติดต่อ',
      copyEmail: 'คัดลอก',
      copyPhone: 'คัดลอก',
      copied: 'คัดลอกแล้ว',
      formTitle: 'ส่งข้อความเข้าอีเมลโดยตรง',
      formHint: 'กรอกแล้วกดส่ง ข้อความจะเข้าอีเมลผมทันที',
      nameLabel: 'ชื่อ / บริษัท',
      namePlaceholder: 'เช่น สมชาย จากทีม Product',
      emailLabel: 'อีเมลของคุณ (สำหรับติดต่อกลับ)',
      emailPlaceholder: 'name@company.com',
      topicLabel: 'หัวข้อ',
      topics: ['ชวนฝึกงาน', 'งาน Frontend / UX-UI', 'พูดคุยทั่วไป'],
      messageLabel: 'ข้อความ',
      messagePlaceholder: 'พิมพ์ข้อความที่ต้องการติดต่อ...',
      sendMailBtn: 'ส่งเข้าอีเมลเลย',
      sendingBtn: 'กำลังส่ง...',
      sentSuccess: 'ส่งข้อความเข้าอีเมลเรียบร้อยแล้วครับ!',
      sentError: 'ส่งไม่สำเร็จชั่วคราว ลองกดคัดลอกข้อความหรือส่งผ่านอีเมลโดยตรงได้เลยครับ',
      copyMsgBtn: 'คัดลอกข้อความ',
    },
    cmd: {
      placeholder: 'ค้นหาเมนูหรือผลงาน...',
      sections: 'หน้าเว็บ',
      projects: 'ผลงาน',
      preferences: 'ธีมและภาษา',
      actions: 'คำสั่งด่วน',
      noResults: 'ไม่พบรายการ',
    },
    footer: {
      copyright: '© 2026 ธนัญกฤดิ ไชยชนะ',
      adminBtn: 'แอดมิน',
    },
  },
} as const;

export const DEFAULT_DATA: PortfolioData = {
  version: 2,
  publishedAt: '2026-12-02T08:15:00.000Z',
  adminPassHash: DEFAULT_ADMIN_HASH,
  profile: {
    avatar: '/images/profile.jpg',
    en: {
      name: 'Thanankrid Chaichana',
      nickname: 'Ice',
      roleTitle: 'Frontend · Full-stack · UX/UI',
      location: 'Ayutthaya, Thailand',
      university: 'Valaya Alongkorn Rajabhat University (Computer Science, Year 3)',
      gpax: '3.88 / 4.00',
      badge: 'Open for Software Developer & UX/UI Internship',
      greeting: "Hi, I'm Ice (Thanankrid) —",
      headline: 'I design clear interfaces and build systems that work in the real world.',
      subheadline:
        '3rd-year Computer Science student (3.88 GPAX) working across UX/UI, Frontend, and Full-stack—from Figma prototypes and React / Node.js web apps to IoT prototypes that earned 43,000 THB in grants and national TV coverage on Amarin TV.',
      gpaxLabel: 'GPAX · Full Scholarship',
      grantsValue: '43,000 THB',
      grantsLabel: 'Innovation Grants',
      hackathonValue: 'Top 20 YMID',
      hackathonLabel: 'National Hackathon',
      mediaValue: 'Amarin TV',
      mediaLabel: 'Featured On',
    },
    th: {
      name: 'ธนัญกฤดิ ไชยชนะ',
      nickname: 'ไอซ์',
      roleTitle: 'Frontend · Full-stack · UX/UI',
      location: 'พระนครศรีอยุธยา, ประเทศไทย',
      university: 'มรภ.วไลยอลงกรณ์ ในพระบรมราชูปถัมภ์ (วิทยาการคอมพิวเตอร์ ปี 3)',
      gpax: '3.88 / 4.00',
      badge: 'กำลังมองหาที่ฝึกงานสาย Software Developer & UX/UI',
      greeting: 'สวัสดีครับ ผม "ไอซ์" ธนัญกฤดิ —',
      headline: 'ออกแบบหน้าเว็บให้เข้าใจง่าย และเขียนระบบให้ใช้งานได้จริง',
      subheadline:
        'นักศึกษาวิทยาการคอมพิวเตอร์ ปี 3 (GPAX 3.88) ทำทั้ง UX/UI, Frontend และ Full-stack ตั้งแต่การออกแบบใน Figma, พัฒนาเว็บแอปด้วย React / Node.js ไปจนถึงต้นแบบ IoT ที่ได้รับทุนรวม 43,000 บาท และออกรายการข่าวช่อง Amarin TV',
      gpaxLabel: 'GPAX · ทุนวไลยอลงกรณ์ 1',
      grantsValue: '43,000 บาท',
      grantsLabel: 'ทุนสนับสนุนรวม',
      hackathonValue: 'Top 20 YMID',
      hackathonLabel: 'ระดับประเทศ',
      mediaValue: 'Amarin TV',
      mediaLabel: 'ออกรายการข่าว',
    },
    contact: {
      email: 'thanan.for.work@gmail.com',
      phone: '083-426-2237',
      github: 'https://github.com/Thanankrid',
      linkedin: 'https://linkedin.com/in/thanankrid-chaichana',
      instagram: 'https://instagram.com/thanan.chn',
    },
    roleTags: [
      'Frontend · React / TS',
      'Full-stack · Node / Laravel',
      'UX/UI · Figma',
      'IoT Prototyping',
    ],
    stats: [
      {
        id: 'stat-gpax',
        icon: 'graduation',
        topTag: 'CS Year 3',
        value: { en: '3.88', th: '3.88' },
        label: { en: 'GPAX · Full Scholarship', th: 'GPAX · ทุนวไลยอลงกรณ์ 1' },
      },
      {
        id: 'stat-grants',
        icon: 'award',
        topTag: '2026',
        value: { en: '43,000 THB', th: '43,000 บาท' },
        label: { en: 'Innovation Grants', th: 'ทุนสนับสนุนรวม' },
      },
      {
        id: 'stat-hackathon',
        icon: 'sparkles',
        topTag: 'NIA',
        value: { en: 'Top 20 YMID', th: 'Top 20 YMID' },
        label: { en: 'National Hackathon', th: 'ระดับประเทศ' },
      },
      {
        id: 'stat-media',
        icon: 'tv',
        topTag: 'CH 34',
        value: { en: 'Amarin TV', th: 'Amarin TV' },
        label: { en: 'Featured On', th: 'ออกรายการข่าว' },
      },
    ],
    lenses: [
      {
        key: 'ux',
        label: 'UX / UI',
        title: {
          en: 'Start from the actual user',
          th: 'เริ่มจากคนใช้งานจริง',
        },
        desc: {
          en: 'Whether designing pill reminders for elderly users or turning PDPA law into visuals, I map clear user flows in Figma to cut unnecessary steps.',
          th: 'ไม่ว่าจะเป็นกล่องยาสำหรับผู้สูงอายุ หรือการสรุปกฎหมาย PDPA ผมวาง flow ใน Figma เพื่อตัดขั้นตอนที่ซับซ้อนให้เข้าใจได้เร็วที่สุด',
        },
      },
      {
        key: 'fe',
        label: 'Frontend',
        title: {
          en: 'Clean, responsive interfaces',
          th: 'หน้าเว็บไวและใช้งานบนมือถือลื่น',
        },
        desc: {
          en: 'Built with React, React Native, TypeScript, and Tailwind CSS—keeping components organized, responsive across screens, and easy for a team to maintain.',
          th: 'พัฒนาด้วย React, React Native, TypeScript และ Tailwind CSS วางโครง Component ให้ทีมอ่านต่อได้ง่ายและรองรับทุกขนาดหน้าจอ',
        },
      },
      {
        key: 'fs',
        label: 'Full-stack & IoT',
        title: {
          en: 'End-to-end systems',
          th: 'เชื่อมหน้าจอเข้ากับระบบและฮาร์ดแวร์',
        },
        desc: {
          en: 'From Node.js, Laravel, and MySQL APIs to n8n workflows and ESP32 microcontrollers—connecting UI with real data and hardware.',
          th: 'ตั้งแต่ API ด้วย Node.js, Laravel และ MySQL ไปจนถึง Workflow บน n8n และบอร์ด ESP32 เพื่อให้งานทำงานได้ครบวงจร',
        },
      },
    ],
  },
  projects: [
    {
      id: 'smart-bottle',
      category: 'iot-system',
      year: '2026',
      featured: true,
      coverImage: '/images/projects/smart-bottle.jpg',
      gallery: [
        '/images/projects/smart-bottle.jpg',
        '/images/projects/smart-bottle-2.jpg',
        '/images/projects/smart-bottle-3.jpg',
        '/images/projects/smart-bottle-4.jpg',
        '/images/projects/smart-bottle-5.jpg',
        '/images/projects/smart-bottle-6.jpg',
        '/images/projects/smart-bottle-7.jpg',
        '/images/gallery/moment-14.jpg',
        '/images/gallery/moment-44.jpg',
        '/images/gallery/moment-52.jpg',
      ],
      title: {
        en: 'Smart Bottle Collection Machine',
        th: 'ตู้รับขวดอัจฉริยะ (Smart Bottle Collection)',
      },
      subtitle: {
        en: 'Automated IoT recycling kiosk built with the local community',
        th: 'ตู้รับขวดพลาสติกอัตโนมัติเพื่อแก้ปัญหาขยะในชุมชน',
      },
      roleTag: {
        en: 'System Design · IoT · Community Pitch',
        th: 'ออกแบบระบบ · IoT · ลงพื้นที่ชุมชน',
      },
      impactBadge: {
        en: '33,000 THB Grant · Amarin TV',
        th: 'ทุน 33,000 บาท · ออกข่าว Amarin TV',
      },
      summary: {
        en: 'Automated bottle-return machine built to manage plastic waste in local communities—awarded 33,000 THB and featured on Amarin TV.',
        th: 'สร้างตู้รับคืนขวดพลาสติกอัตโนมัติด้วยแนวคิดวิศวกรสังคมเพื่อจัดการขยะในชุมชนจริง ได้รับทุน 33,000 บาท และออกข่าวช่อง Amarin TV',
      },
      problem: {
        en: 'Local communities struggled with unsorted plastic bottle waste because manual sorting had low participation.',
        th: 'ชุมชนมีปัญหาขยะขวดพลาสติกสะสมและคัดแยกยาก เนื่องจากระบบเดิมไม่มีแรงจูงใจและใช้งานไม่สะดวก',
      },
      approach: {
        en: 'Interviewed residents using Social Engineer tools, then built an automated IoT unit with sensors and microcontroller logic to detect and collect bottles.',
        th: 'ลงพื้นที่เก็บข้อมูลจากคนในชุมชน ก่อนออกแบบระบบฮาร์ดแวร์ร่วมกับเซนเซอร์และไมโครคอนโทรลเลอร์ให้รับและตรวจนับขวดได้อัตโนมัติ',
      },
      outcome: {
        en: 'Won 2nd Runner-Up at Social Engineer Concept 2026, received 33,000 THB funding, and featured on Amarin TV.',
        th: 'คว้ารางวัลรองชนะเลิศอันดับ 2 Social Engineer Concept 2026 พร้อมทุนพัฒนา 33,000 บาท และออกรายการข่าว Amarin TV',
      },
      stack: ['ESP32', 'Sensors', 'C/C++', 'Social Engineer', 'Prototyping'],
      externalLinks: [],
    },
    {
      id: 'smart-pill-box',
      category: 'iot-system',
      year: '2026',
      featured: true,
      coverImage: '/images/projects/smart-pill-box-2.jpg',
      gallery: [
        '/images/projects/smart-pill-box-2.jpg',
        '/images/projects/smart-pill-box.jpg',
        '/images/projects/smart-pill-box-3.jpg',
        '/images/projects/smart-pill-box-4.jpg',
      ],
      title: {
        en: 'Smart Pill Box',
        th: 'กล่องยาอัจฉริยะ (Smart Pill Box)',
      },
      subtitle: {
        en: 'IoT medication dispenser for chronic patients and elderly users',
        th: 'ต้นแบบ IoT แจ้งเตือนการทานยาสำหรับผู้สูงอายุและผู้ป่วยเรื้อรัง',
      },
      roleTag: {
        en: 'Product UX · IoT · Startup Pitch',
        th: 'ออกแบบ UX · IoT · Startup Pitch',
      },
      impactBadge: {
        en: '10,000 THB Funding',
        th: 'ทุนสนับสนุน 10,000 บาท',
      },
      summary: {
        en: 'IoT pill dispenser that alerts chronic patients and elderly users on schedule, reducing missed doses.',
        th: 'กล่องยาอัจฉริยะที่ช่วยแจ้งเตือนผู้ป่วยเรื้อรังและผู้สูงอายุที่มักลืมทานยา ให้ทานยาได้ตรงมื้อและลดความสับสน',
      },
      problem: {
        en: 'Elderly patients often forget doses or mix up pill timings, while phone-only apps are hard for them to operate.',
        th: 'ผู้ป่วยเรื้อรังและผู้สูงอายุมักลืมทานยาหรือจำสลับมื้อ ขณะที่แอปบนมือถืออย่างเดียวมักใช้งานยากเกินไปสำหรับผู้สูงอายุ',
      },
      approach: {
        en: 'Combined clear physical pill compartments with scheduled hardware alerts and connected IoT status tracking.',
        th: 'แยกช่องยาให้เห็นชัดเจนควบคู่กับเสียง/ไฟแจ้งเตือนตรงเวลา และเชื่อมข้อมูลสถานะผ่าน IoT เพื่อให้ญาติหรือผู้ดูแลติดตามได้',
      },
      outcome: {
        en: 'Awarded 10,000 THB funding at Pitching Startup Innovation For Social Impact (Jul–Oct 2026).',
        th: 'ได้รับเงินทุนสนับสนุน 10,000 บาท จากเวที Pitching Startup Innovation For Social Impact',
      },
      stack: ['ESP32 / Arduino', 'IoT Alerts', 'UX Design', 'Pitching'],
      externalLinks: [],
    },
    {
      id: 'ymid-hackathon',
      category: 'hackathon',
      year: '2026',
      featured: true,
      coverImage: '/images/projects/ymid-hackathon.jpg',
      gallery: [
        '/images/projects/ymid-hackathon.jpg',
        '/images/projects/ymid-hackathon-2.jpg',
        '/images/projects/ymid-hackathon-3.jpg',
        '/images/projects/ymid-hackathon-4.jpg',
        '/images/projects/ymid-hackathon-5.jpg',
        '/images/projects/ymid-hackathon-6.jpg',
        '/images/projects/ymid-hackathon-7.jpg',
      ],
      title: {
        en: 'YMID Hub Hackathon 2026 — Medical Track',
        th: 'YMID Hub Hackathon 2026 (สายนวัตกรรมทางการแพทย์)',
      },
      subtitle: {
        en: 'Cross-university national medical innovation sprint (NIA & MHESI)',
        th: 'แข่งขันระดับประเทศร่วมทีมกับนักศึกษาแพทย์ต่างมหาวิทยาลัย (NIA & อว.)',
      },
      roleTag: {
        en: 'Tech & UX Ideation · Cross-team',
        th: 'สาย Tech & UX · ทีมสหวิชาชีพ',
      },
      impactBadge: {
        en: 'Top 20 National Finalist',
        th: 'Top 20 รอบ Final ระดับประเทศ',
      },
      summary: {
        en: 'Teamed up with medical students across universities under NIA & MHESI, reaching Top 20 nationally.',
        th: 'ร่วมทีมข้ามมหาวิทยาลัยกับนักศึกษาแพทย์ในเวทีนวัตกรรมทางการแพทย์ จัดโดย NIA และ อว. จนเข้ารอบ Final 20 ทีมสุดท้ายระดับประเทศ',
      },
      problem: {
        en: 'Translating clinical problems raised by medical students into a workable software/hardware product within hackathon hours.',
        th: 'แปลงปัญหาหน้างานทางการแพทย์ให้เป็นโซลูชันเทคโนโลยีและ User Flow ที่ทำได้จริงภายในเวลาจำกัด',
      },
      approach: {
        en: 'Designed system architecture, user journeys, and pitch visuals bridging tech feasibility with medical workflows.',
        th: 'วางโครงสร้างระบบ เชื่อมต่อเทคโนโลยี และเรียบเรียง User Journey สำหรับนำเสนอต่อคณะกรรมการ',
      },
      outcome: {
        en: 'Placed Top 20 Finalist nationwide at YMID Hub Hackathon 2026.',
        th: 'ผ่านเข้ารอบ Final ระดับประเทศ (Top 20) ในโครงการ YMID Hub Hackathon 2026',
      },
      stack: ['Product Ideation', 'System Architecture', 'UX Flow', 'Rapid Prototyping'],
      externalLinks: [],
    },
    {
      id: 'pdpa-dataviz',
      category: 'ux-dataviz',
      year: '2025',
      coverImage: '/images/projects/pdpa-infographic.jpg',
      gallery: [
        '/images/projects/pdpa-infographic.jpg',
        '/images/projects/pdpa-infographic-2.jpg',
      ],
      title: {
        en: 'PDPA Data Visualization & Infographic',
        th: 'PDPA Data Visualization & Infographic',
      },
      subtitle: {
        en: 'Making Thai personal data protection law easy to read',
        th: 'สรุปกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ด้วย Data Visualization',
      },
      roleTag: {
        en: 'Information Architecture · Visual UI',
        th: 'วางโครงสร้างข้อมูล · ออกแบบ Visual',
      },
      impactBadge: {
        en: '1st Runner-Up · VRU GE DAY 2025',
        th: 'รองชนะเลิศอันดับ 1 · GE DAY 2568',
      },
      summary: {
        en: 'Turned dense PDPA rules, consent rights, and survey statistics into a clear visual hierarchy.',
        th: 'จัดโครงสร้างข้อมูลและทำ Data Visualization สรุปสาระสำคัญของกฎหมาย PDPA สิทธิเจ้าของข้อมูล และสถิติการรับรู้ให้อ่านเข้าใจง่าย',
      },
      problem: {
        en: 'Legal PDPA text is dense and technical, making it hard for students and the public to understand their rights.',
        th: 'เนื้อหากฎหมาย PDPA มักเต็มไปด้วยศัพท์เฉพาะ ทำให้คนทั่วไปไม่เข้าใจสิทธิและความยินยอมของตนเอง',
      },
      approach: {
        en: 'Chunked information into scannable visual cards with color coding and clear statistical callouts.',
        th: 'แบ่งข้อมูลเป็นหมวดที่กวาดสายตาอ่านได้เร็ว แยกสีตามหัวข้อ และดึงตัวเลขสถิติมาแสดงให้ชัดเจน',
      },
      outcome: {
        en: 'Won 1st Runner-Up at VRU GE DAY 2025 Infographic Competition.',
        th: 'คว้ารางวัลรองชนะเลิศอันดับ 1 การนำเสนอ Infographic งาน GE DAY ประจำปี 2568',
      },
      stack: ['Information Design', 'Data Visualization', 'Visual Hierarchy'],
      externalLinks: [],
    },
    {
      id: 'smart-blind-stick',
      category: 'iot-system',
      year: '2025',
      coverImage: '/images/projects/smart-blind-stick.jpg',
      gallery: [
        '/images/projects/smart-blind-stick.jpg',
        '/images/projects/smart-blind-stick-2.jpg',
        '/images/projects/smart-blind-stick-3.jpg',
        '/images/projects/smart-blind-stick-4.jpg',
      ],
      title: {
        en: 'Smart Blind Stick',
        th: 'ไม้เท้าอัจฉริยะ (Smart Blind Stick)',
      },
      subtitle: {
        en: 'Obstacle-detecting assistive cane for visually impaired users',
        th: 'ไม้เท้าตรวจจับสิ่งกีดขวางเพื่อความปลอดภัยของผู้พิการทางสายตา',
      },
      roleTag: {
        en: 'Embedded Logic · Assistive Tech',
        th: 'ระบบเซนเซอร์ · Assistive Tech',
      },
      impactBadge: {
        en: '2nd Runner-Up · Productive Learning',
        th: 'รองชนะเลิศอันดับ 2 ระดับหลักสูตร',
      },
      summary: {
        en: 'Built an obstacle-detecting cane with microcontrollers and ultrasonic sensors to alert users before collision.',
        th: 'พัฒนาไม้เท้าอัจฉริยะด้วยไมโครคอนโทรลเลอร์และเซนเซอร์ตรวจจับสิ่งกีดขวาง เพื่อช่วยแจ้งเตือนล่วงหน้า',
      },
      problem: {
        en: 'Standard canes only detect obstacles after physical contact on the ground.',
        th: 'ไม้เท้าทั่วไปตรวจจับสิ่งกีดขวางได้เมื่อสัมผัสแล้วเท่านั้น',
      },
      approach: {
        en: 'Integrated ultrasonic distance sensing with threshold alerts for immediate non-visual feedback.',
        th: 'ต่อเซนเซอร์วัดระยะเข้ากับไมโครคอนโทรลเลอร์เพื่อส่งสัญญาณเตือนทันทีเมื่อเข้าใกล้สิ่งกีดขวาง',
      },
      outcome: {
        en: 'Won 2nd Runner-Up (Program Level) and Honorable Mention (Faculty Level) at Productive Learning 2025.',
        th: 'รองชนะเลิศอันดับ 2 ระดับหลักสูตร และรางวัลชมเชยระดับคณะ กิจกรรม Productive Learning 2568',
      },
      stack: ['Arduino / MCU', 'Ultrasonic Sensor', 'C/C++'],
      externalLinks: [],
    },
    {
      id: 'netzero-infographic',
      category: 'ux-dataviz',
      year: '2025',
      coverImage: '/images/projects/netzero-infographic.jpg',
      gallery: [
        '/images/projects/netzero-infographic.jpg',
        '/images/projects/netzero-infographic-2.jpg',
        '/images/projects/netzero-infographic-3.jpg',
        '/images/projects/netzero-infographic-4.jpg',
        '/images/projects/netzero-infographic-5.jpg',
      ],
      title: {
        en: 'NET ZERO Campus Innovation & Infographic',
        th: 'NET ZERO Campus Innovation & Infographic',
      },
      subtitle: {
        en: 'Campus waste-reduction concept and visual presentation',
        th: 'แนวคิดนวัตกรรมจัดการขยะเป็นศูนย์และการออกแบบสื่อ Infographic',
      },
      roleTag: {
        en: 'Concept Design · Visual Storytelling',
        th: 'ออกแบบแนวคิด · สื่อสารด้วยภาพ',
      },
      impactBadge: {
        en: '2nd Runner-Up · Campus Competition',
        th: 'รองชนะเลิศอันดับ 2 · ระดับมหาวิทยาลัย',
      },
      summary: {
        en: 'Created a dormitory waste-reduction concept and infographic pitch to reduce campus emissions.',
        th: 'ออกแบบแนวคิดการจัดการขยะเป็นศูนย์ในหอพักและพื้นที่มหาวิทยาลัย พร้อมสื่อ Infographic ประกอบการนำเสนอ',
      },
      problem: {
        en: 'Sustainability goals feel abstract unless connected to daily dormitory routines.',
        th: 'เป้าหมาย Net Zero มักดูไกลตัวหากไม่ได้เชื่อมโยงกับพฤติกรรมในหอพักของนักศึกษา',
      },
      approach: {
        en: 'Mapped practical waste-sorting habits into an approachable visual campaign.',
        th: 'สรุปขั้นตอนลดและคัดแยกขยะที่ทำตามได้จริงออกมาเป็นภาพ Infographic ที่เข้าใจง่าย',
      },
      outcome: {
        en: 'Won 2nd Runner-Up (2,000 THB prize) at NET ZERO Campus Innovation & Infographic Competition.',
        th: 'คว้ารางวัลรองชนะเลิศอันดับ 2 จากการประกวด NET ZERO Campus มรภ.วไลยอลงกรณ์ฯ',
      },
      stack: ['Infographic Design', 'Presentation', 'Sustainability'],
      externalLinks: [],
    },
    {
      id: 'ai-prompt-hackathon',
      category: 'hackathon',
      year: '2024',
      coverImage: '/images/gallery/moment-05.jpg',
      gallery: ['/images/gallery/moment-05.jpg', '/images/gallery/moment-04.jpg'],
      title: {
        en: 'VRU AI Prompt Mini Hackathon 2024',
        th: 'VRU AI Prompt Mini Hackathon 2024 (ทีม Comqueror)',
      },
      subtitle: {
        en: 'Fast problem-solving with AI prompting under time pressure',
        th: 'แข่งขันประยุกต์ใช้ AI และแก้โจทย์เฉพาะหน้าภายใต้เวลาจำกัด',
      },
      roleTag: {
        en: 'AI Prompting · Team Comqueror',
        th: 'Prompt Engineering · ทีม Comqueror',
      },
      impactBadge: {
        en: '2nd Runner-Up · University Level',
        th: 'รองชนะเลิศอันดับ 2 ระดับอุดมศึกษา',
      },
      summary: {
        en: 'Competed in VRU Science Week AI Prompt Mini Hackathon 2024 under Team Comqueror, winning 2nd Runner-Up.',
        th: 'ร่วมทีม Comqueror แข่งขันประยุกต์ใช้ AI แก้ปัญหาเฉพาะหน้าในงานสัปดาห์วิทยาศาสตร์ ประจำปี 2567 จนคว้ารางวัลรองชนะเลิศอันดับ 2',
      },
      problem: {
        en: 'Needed accurate, structured outputs from AI tools under strict hackathon competition timing.',
        th: 'ต้องออกแบบ Prompt และจัดการผลลัพธ์จาก AI ให้ตรงโจทย์และแม่นยำภายใต้เวลาแข่งขันที่จำกัด',
      },
      approach: {
        en: 'Structured multi-step prompts with clear constraints, iterative verification, and live team coordination.',
        th: 'แบ่งขั้นตอนการสั่งงาน AI เป็นโครงสร้างชัดเจน ตรวจสอบผลลัพธ์ซ้ำ และแบ่งหน้าที่ในทีมอย่างรวดเร็ว',
      },
      outcome: {
        en: 'Won 2nd Runner-Up (Higher Education Level) at VRU AI Prompt Mini Hackathon 2024.',
        th: 'คว้ารางวัลรองชนะเลิศอันดับ 2 ระดับอุดมศึกษา กิจกรรม VRU AI Prompt Mini Hackathon 2024',
      },
      stack: ['Prompt Engineering', 'AI Workflow', 'Teamwork'],
      externalLinks: [],
    },
    {
      id: 'ge-soap-2567',
      category: 'other',
      year: '2024',
      coverImage: '/images/gallery/moment-48.jpg',
      gallery: [
        '/images/gallery/moment-48.jpg',
        '/images/gallery/moment-25.jpg',
        '/images/gallery/moment-82.jpg',
        '/images/gallery/moment-26.jpg',
      ],
      title: {
        en: 'Upcycled Coffee Grounds Soap (GE DAY 2024)',
        th: 'สบู่อุ่นใจ ห่วงใยสิ่งแวดล้อม (GE DAY 2567)',
      },
      subtitle: {
        en: 'Turning leftover coffee grounds into eco-friendly soap',
        th: 'แปรรูปกากกาแฟเหลือทิ้งเป็นผลิตภัณฑ์ทำความสะอาดรักษ์โลก',
      },
      roleTag: {
        en: 'Product Idea · Production · Knowledge Sharing',
        th: 'คิดค้นผลิตภัณฑ์ · ลงมือทำ · ถ่ายทอดความรู้',
      },
      impactBadge: {
        en: '2nd Runner-Up · VRU GE DAY 2567',
        th: 'รองชนะเลิศอันดับ 2 · GE DAY 2567',
      },
      summary: {
        en: 'Upcycled wasted coffee grounds into natural exfoliating soap and shared the process with fellow students.',
        th: 'นำกากกาแฟเหลือทิ้งจากร้านกาแฟมาแปรรูปเป็นสบู่ขัดผิวรักษ์โลก พร้อมลงพื้นที่แจกจ่ายและถ่ายทอดวิธีการทำให้กับนักศึกษา',
      },
      problem: {
        en: 'Local coffee shops throw away large amounts of used coffee grounds daily as organic waste.',
        th: 'ร้านกาแฟรอบมหาวิทยาลัยมีกากกาแฟเหลือทิ้งจำนวนมากทุกวันโดยไม่ได้นำไปใช้ประโยชน์ต่อ',
      },
      approach: {
        en: 'Formulated, molded, and tested coffee-bean shaped soap bars, then presented and shared samples across campus.',
        th: 'ทดลองสูตร ขึ้นรูปสบู่ลายเมล็ดกาแฟ ทดสอบการใช้งานจริง และนำเสนอต่อคณะกรรมการและนักศึกษา',
      },
      outcome: {
        en: 'Won 2nd Runner-Up at VRU GE DAY 2024 (2567) Student Showcase.',
        th: 'คว้ารางวัลรองชนะเลิศอันดับ 2 โครงงาน GE DAY ประจำปีการศึกษา 2567',
      },
      stack: ['Product Prototyping', 'Upcycling', 'Presentation'],
      externalLinks: [],
    },
  ],
  skills: [
    {
      id: 'frontend-mobile',
      category: 'frontend',
      title: { en: 'Frontend & Mobile', th: 'Frontend & Mobile' },
      items: [
        {
          id: 'react',
          name: 'React',
          note: { en: 'Interactive web UI & state', th: 'สร้าง UI แบบโต้ตอบและจัดการ State' },
        },
        {
          id: 'react-native',
          name: 'React Native',
          note: { en: 'Cross-platform mobile apps', th: 'พัฒนาแอปมือถือข้ามแพลตฟอร์ม' },
        },
        {
          id: 'ts',
          name: 'TypeScript',
          note: { en: 'Type-safe frontend & APIs', th: 'คุม Type ของหน้าบ้านและ API' },
        },
        {
          id: 'js',
          name: 'JavaScript (ES6+)',
          note: { en: 'DOM, async logic & APIs', th: 'ตรรกะหน้าเว็บ, Async และ Browser APIs' },
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          note: { en: 'Responsive layout & themes', th: 'จัด Layout Responsive และธีม' },
        },
        {
          id: 'html-css',
          name: 'HTML5 / CSS3',
          note: { en: 'Semantic markup & styling', th: 'โครงสร้างเว็บและจัดหน้าจอ' },
        },
      ],
    },
    {
      id: 'ux-design',
      category: 'frontend',
      title: { en: 'UX/UI & Visual Design', th: 'UX/UI & Visual Design' },
      items: [
        {
          id: 'figma',
          name: 'Figma',
          note: { en: 'Wireframes, flows & prototypes', th: 'วาง Wireframe, User Flow และ Prototype' },
        },
        {
          id: 'design-thinking',
          name: 'Design Thinking',
          note: { en: 'True Digital Academy & Chula', th: 'True Digital Academy & จุฬาฯ' },
        },
        {
          id: 'dataviz',
          name: 'Data Visualization',
          note: { en: 'Award-winning infographics', th: 'ออกแบบ Infographic ชนะรางวัลระดับคณะ' },
        },
        {
          id: 'agile-ux',
          name: 'Agile & UX',
          note: { en: 'User feedback iteration', th: 'ปรับปรุงงานตามฟีดแบ็กผู้ใช้งาน' },
        },
      ],
    },
    {
      id: 'backend-db',
      category: 'fullstack',
      title: { en: 'Backend, Languages & Databases', th: 'Backend, ภาษาโปรแกรม & ฐานข้อมูล' },
      items: [
        {
          id: 'nodejs',
          name: 'Node.js',
          note: { en: 'REST APIs & backend services', th: 'สร้าง REST API และระบบหลังบ้าน' },
        },
        {
          id: 'laravel',
          name: 'Laravel & PHP',
          note: { en: 'MVC web apps & routing', th: 'พัฒนาเว็บแอปสถาปัตยกรรม MVC' },
        },
        {
          id: 'python',
          name: 'Python',
          note: { en: 'Scripting & Data Labeling', th: 'เขียนสคริปต์และ Data Labeling (จีน 100 ชม.)' },
        },
        {
          id: 'mysql',
          name: 'MySQL & SQL',
          note: { en: 'Relational schema & queries', th: 'ออกแบบฐานข้อมูลและเขียน Query' },
        },
        {
          id: 'java-c',
          name: 'Java / C / C++',
          note: { en: 'CS fundamentals & embedded', th: 'พื้นฐานวิทยาการคอมฯ และระบบฝังตัว' },
        },
        {
          id: 'git',
          name: 'Git & GitHub',
          note: { en: 'Version control & teamwork', th: 'จัดการเวอร์ชันโค้ดและทำงานร่วมกับทีม' },
        },
      ],
    },
    {
      id: 'iot-automation',
      category: 'iot-ai',
      title: { en: 'IoT, Automation & AI', th: 'IoT, Automation & AI' },
      items: [
        {
          id: 'esp32',
          name: 'ESP32 / Arduino',
          note: { en: 'Microcontrollers & sensors', th: 'ไมโครคอนโทรลเลอร์และการต่อเซนเซอร์' },
        },
        {
          id: 'n8n',
          name: 'n8n',
          note: { en: 'Workflow automation & webhooks', th: 'เชื่อม Workflow อัตโนมัติและ Webhook' },
        },
        {
          id: 'prompt',
          name: 'Prompt Engineering',
          note: { en: 'AI workflows & rapid build', th: 'ประยุกต์ AI ช่วยพัฒนาโปรเจกต์' },
        },
        {
          id: 'bigdata',
          name: 'Big Data & Labeling',
          note: { en: 'Jingshi Institute TA & China cert', th: 'ผู้ช่วยสอน Jingshi Institute & ทุนจีน' },
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'royal-award-2026',
      period: '2026 (2569)',
      type: 'experience',
      image: '/images/gallery/moment-41.jpg',
      title: {
        en: 'Royal Award Nominee (Central Region Higher Education)',
        th: 'ตัวแทนนำเสนอคัดเลือกนักศึกษารางวัลพระราชทาน (เขตภาคกลาง)',
      },
      org: {
        en: 'Valaya Alongkorn Rajabhat University',
        th: 'มรภ.วไลยอลงกรณ์ ในพระบรมราชูปถัมภ์',
      },
      detail: {
        en: 'Selected as 3rd-year Computer Science representative for the 2026 Royal Award selection.',
        th: 'เป็นตัวแทนนักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ เข้ารับการคัดเลือกนักศึกษารางวัลพระราชทาน ระดับอุดมศึกษา เขตภาคกลาง ประจำปีการศึกษา 2569',
      },
      highlight: {
        en: '3.88 GPAX · Full Scholarship',
        th: 'GPAX 3.88 · ทุนวไลยอลงกรณ์ 1',
      },
    },
    {
      id: 'jingshi-ta-2026',
      period: '2026',
      type: 'experience',
      image: '/images/gallery/moment-68.jpg',
      title: {
        en: 'Student Assistant — Jingshi Institute (Big Data Technology)',
        th: 'นักศึกษาผู้ช่วยสอน (Student Assistant) — Jingshi Institute',
      },
      org: {
        en: 'VRU E-sports Lab × Visiting Professors from China',
        th: 'โครงการฝึกอบรม Big Data Technology ณ ห้องปฏิบัติการ E-sports VRU',
      },
      detail: {
        en: 'Assisted visiting professors from China during Big Data workshops and helped students troubleshoot lab exercises.',
        th: 'ช่วยประสานงานและถ่ายทอดความรู้ร่วมกับอาจารย์ผู้เชี่ยวชาญจากประเทศจีน พร้อมช่วยแก้ปัญหาให้นักศึกษาในแล็บ Big Data',
      },
    },
    {
      id: 'treasurer-2025',
      period: '2025 – 2026',
      type: 'experience',
      image: '/images/gallery/moment-24.jpg',
      title: {
        en: 'Treasurer — Student Council, Faculty of Science & Technology',
        th: 'เหรัญญิกสโมสรนักศึกษา คณะวิทยาศาสตร์และเทคโนโลยี',
      },
      org: {
        en: 'SMO SCITECH VRU (Academic Year 2568)',
        th: 'สโมสรนักศึกษาคณะวิทยาศาสตร์และเทคโนโลยี ประจำปีการศึกษา 2568',
      },
      detail: {
        en: 'Managed faculty student council budgets, expense tracking, fundraising, and faculty event logistics.',
        th: 'บริหารจัดการงบประมาณและบัญชีอย่างโปร่งใส จัดหารายได้ และร่วมบริหารกิจกรรมคณะฯ (ปฐมนิเทศ ค่ายวิทยาศาสตร์ กีฬาสี และ 9 Science เกมส์)',
      },
    },
    {
      id: 'china-exchange-2025',
      period: 'May – Jun 2025',
      type: 'experience',
      image: '/images/gallery/moment-58.jpg',
      title: {
        en: 'Short-Term Exchange Student (Python & Data Labeling)',
        th: 'นักศึกษาแลกเปลี่ยนระยะสั้น ณ สาธารณรัฐประชาชนจีน (ทุนมหาวิทยาลัย)',
      },
      org: {
        en: 'Guizhou Technological College of Machinery and Electricity (GZTCME), China',
        th: 'Guizhou Technological College of Machinery and Electricity (GZTCME), จีน',
      },
      detail: {
        en: 'Awarded a university scholarship to complete the 100-hour 2025 Skill-Based Innovation Class in Python and Data Labeling.',
        th: 'ได้รับทุนมหาวิทยาลัยสำเร็จหลักสูตร "Python & Data Labeling" รวม 100 ชั่วโมง ภายใต้โครงการ 2025 Skill-Based Innovation Class',
      },
    },
    {
      id: 'stikom-bali-2025',
      period: '2025',
      type: 'experience',
      image: '/images/gallery/moment-09.jpg',
      title: {
        en: 'Student Buddy & Speech Representative (ITB STIKOM Bali)',
        th: 'ตัวแทนนักศึกษา (Student Buddy) ต้อนรับ ITB STIKOM Bali อินโดนีเซีย',
      },
      org: {
        en: 'VRU International Collaboration',
        th: 'ความร่วมมือนานาชาติ คณะวิทยาศาสตร์และเทคโนโลยี มรภ.วไลยอลงกรณ์ฯ',
      },
      detail: {
        en: 'Hosted visiting students from Indonesia and delivered an official congratulatory speech for ITB STIKOM Bali’s 23rd Dies Natalis.',
        th: 'ต้อนรับและดูแลคณะนักศึกษาจากประเทศอินโดนีเซีย พร้อมเป็นตัวแทนสโมสรนักศึกษากล่าวสุนทรพจน์เนื่องในโอกาสครบรอบ 23 ปีของสถาบัน',
      },
    },
    {
      id: 'award-social-engineer-2026',
      period: '2026',
      type: 'award',
      image: '/images/projects/smart-bottle.jpg',
      title: {
        en: '2nd Runner-Up — Social Engineer Concept 2026 (33,000 THB)',
        th: 'รองชนะเลิศอันดับ 2 — Social Engineer Concept 2026 (ทุน 33,000 บาท)',
      },
      org: {
        en: 'Smart Bottle Collection Machine · Amarin TV',
        th: 'ผลงาน "ตู้รับขวดอัจฉริยะ" · ออกรายการข่าว Amarin TV',
      },
      detail: {
        en: 'Received 33,000 THB in project grants and national TV news coverage on Amarin TV.',
        th: 'ได้รับทุนสนับสนุน 33,000 บาท และได้รับการเผยแพร่ข่าวทางช่อง Amarin TV',
      },
    },
    {
      id: 'award-ymid-2026',
      period: '2026',
      type: 'award',
      image: '/images/projects/ymid-hackathon.jpg',
      title: {
        en: 'Top 20 National Finalist — YMID Hub Hackathon 2026',
        th: 'Top 20 รอบ Final ระดับประเทศ — YMID Hub Hackathon 2026',
      },
      org: {
        en: 'National Innovation Agency (NIA) & MHESI',
        th: 'สำนักงานนวัตกรรมแห่งชาติ (NIA) ร่วมกับ อว.',
      },
      detail: {
        en: 'Medical innovation track collaborating with medical students across universities.',
        th: 'ร่วมทีมข้ามมหาวิทยาลัยกับนักศึกษาแพทย์ แข่งขันพัฒนานวัตกรรมทางการแพทย์ระดับประเทศ',
      },
    },
    {
      id: 'award-pillbox-2026',
      period: '2026',
      type: 'award',
      image: '/images/projects/smart-pill-box-2.jpg',
      title: {
        en: '10,000 THB Funding — Pitching Startup Innovation For Social Impact',
        th: 'ทุนสนับสนุน 10,000 บาท — Pitching Startup Innovation For Social Impact',
      },
      org: {
        en: 'Smart Pill Box (IoT Healthcare Prototype)',
        th: 'ผลงาน "กล่องยาอัจฉริยะ" ดูแลผู้ป่วยเรื้อรังและผู้สูงอายุ',
      },
      detail: {
        en: 'Awarded 10,000 THB to prototype an IoT medication alert system for chronic patients.',
        th: 'ได้รับเงินรางวัลสนับสนุน 10,000 บาท จากการพัฒนานวัตกรรมกล่องยาอัจฉริยะ',
      },
    },
    {
      id: 'award-pdpa-2025',
      period: '2025',
      type: 'award',
      image: '/images/projects/pdpa-infographic.jpg',
      title: {
        en: '1st Runner-Up — VRU GE DAY 2025 Infographic (PDPA Data Viz)',
        th: 'รองชนะเลิศอันดับ 1 — การนำเสนอ Infographic (PDPA Data Visualization)',
      },
      org: {
        en: 'VRU GE DAY 2568',
        th: 'กิจกรรม GE DAY ประจำปี 2568 มรภ.วไลยอลงกรณ์ฯ',
      },
      detail: {
        en: 'Recognized for using Data Visualization to communicate Thai PDPA privacy law clearly.',
        th: 'โดดเด่นด้านการใช้ Data Visualization ถ่ายทอดกฎหมายคุ้มครองข้อมูลส่วนบุคคลให้เข้าใจง่าย',
      },
    },
    {
      id: 'award-other-2024',
      period: '2024 – 2025',
      type: 'award',
      image: '/images/gallery/moment-05.jpg',
      title: {
        en: 'Additional Hackathon & Innovation Awards',
        th: 'รางวัลการแข่งขันและนวัตกรรมอื่นๆ',
      },
      org: {
        en: 'AI Prompt Hackathon · Productive Learning · NET ZERO · GE DAY',
        th: 'AI Prompt Hackathon · Productive Learning · NET ZERO · GE DAY',
      },
      detail: {
        en: '2nd Runner-Up VRU AI Prompt Mini Hackathon 2024 (Team Comqueror); 2nd Runner-Up Smart Blind Stick (Productive Learning 2025); 2nd Runner-Up NET ZERO Campus Infographic; 2nd Runner-Up Upcycled Coffee Soap (GE DAY 2024).',
        th: 'รองฯ 2 AI Prompt Mini Hackathon 2024 (ทีม Comqueror); รองฯ 2 ไม้เท้าอัจฉริยะ (Productive Learning 2568); รองฯ 2 NET ZERO Campus Infographic; รองฯ 2 สบู่อุ่นใจ (GE DAY 2567)',
      },
    },
    {
      id: 'cert-china-100h',
      period: '2025',
      type: 'cert',
      image: '/images/gallery/moment-64.jpg',
      title: {
        en: 'Python & Data Labeling (100 Hours) — GZTCME China',
        th: 'ประกาศนียบัตร Python & Data Labeling (100 ชม.) — ประเทศจีน',
      },
      org: {
        en: 'Guizhou Technological College of Machinery and Electricity',
        th: 'Guizhou Technological College of Machinery and Electricity (GZTCME)',
      },
      detail: {
        en: 'Completed the 2025 Skill-Based Innovation Class (100 credits/hours) in Python and Data Labeling.',
        th: 'สำเร็จหลักสูตร 2025 Skill-Based Innovation Class ด้าน Python และ Data Labeling รวม 100 ชั่วโมง',
      },
    },
    {
      id: 'cert-ux',
      period: '2024 – 2026',
      type: 'cert',
      title: {
        en: 'UX, UI & Design Thinking Certifications',
        th: 'ใบรับรองด้าน UX / UI และ Design Thinking',
      },
      org: {
        en: 'True Digital Academy · Chulalongkorn University (Chula Neuron)',
        th: 'True Digital Academy · จุฬาลงกรณ์มหาวิทยาลัย (Chula Neuron)',
      },
      detail: {
        en: 'Introduction to UX, Introduction to CX, Introduction to Agile, Design Thinking for Digital Solutions, and Designing Engaging Mobile Applications.',
        th: 'Introduction to UX, Introduction to CX, Introduction to Agile (True Digital Academy), Design Thinking for Digital Solutions และ การออกแบบแอปพลิเคชันให้ผู้ใช้งานประทับใจ (จุฬาฯ Neuron)',
      },
    },
    {
      id: 'cert-data-ai',
      period: '2024 – 2025',
      type: 'cert',
      title: {
        en: 'Data, SQL & Generative AI Certifications',
        th: 'ใบรับรองด้านฐานข้อมูล SQL, Big Data และ Generative AI',
      },
      org: {
        en: 'Chula MOOC · Chula Neuron',
        th: 'Chula MOOC · Chula Neuron',
      },
      detail: {
        en: 'Database Management with SQL (Chula MOOC), Generative AI & ChatGPT (Chula MOOC), Data and its Relationship, and Exploring Digital Technology Landscape.',
        th: 'Database Management with SQL (Chula MOOC), Generative AI & ChatGPT (Chula MOOC), Data and its relationship และ Exploring Digital Technology Landscape',
      },
    },
    {
      id: 'cert-pm',
      period: '2024 – 2026',
      type: 'cert',
      image: '/images/gallery/moment-55.jpg',
      title: {
        en: 'Tech Forum, Digital Marketing & Leadership Certificates',
        th: 'ใบรับรองด้าน Tech Forum, Digital Marketing และผู้นำนักศึกษา',
      },
      org: {
        en: 'NIA · ThaiHealth Academy · True Digital Academy · VRU',
        th: 'สำนักงานนวัตกรรมแห่งชาติ (NIA) · สสส. · True Digital Academy · มรภ.วไลยอลงกรณ์ฯ',
      },
      detail: {
        en: 'YMID HUB HAPPENING: Tech Forum & Hackathon 2026 (NIA), Introduction to Digital Marketing (True Digital Academy), Result-Based Project Execution, and Student Council Treasurer.',
        th: 'YMID HUB HAPPENING: Tech Forum and Hackathon 2026 (NIA), Introduction to Digital Marketing, การดำเนินโครงการให้ได้ผลสัมฤทธิ์ และเกียรติบัตรเหรัญญิกสโมสรฯ',
      },
    },
  ],
  marquee: [
    {
      id: 'mq-1',
      image: '/images/projects/smart-bottle.jpg',
      caption: {
        th: 'รับทุนสนับสนุน 33,000 บาท — ตู้รับขวดอัจฉริยะ',
        en: '33,000 THB Grant — Smart Bottle Collection Machine',
      },
    },
    {
      id: 'mq-2',
      image: '/images/projects/ymid-hackathon.jpg',
      caption: {
        th: 'Top 20 ระดับประเทศ — YMID Hub Hackathon 2026',
        en: 'Top 20 National Finalist — YMID Hub Hackathon 2026',
      },
    },
    {
      id: 'mq-3',
      image: '/images/projects/smart-pill-box-2.jpg',
      caption: {
        th: 'รับทุน 10,000 บาท — กล่องยาอัจฉริยะ (Smart Pill Box)',
        en: '10,000 THB Startup Pitch — Smart Pill Box',
      },
    },
    {
      id: 'mq-4',
      image: '/images/gallery/moment-58.jpg',
      caption: {
        th: 'นักศึกษาแลกเปลี่ยน ณ GZTCME ประเทศจีน (Python & Data Labeling)',
        en: 'Exchange Scholar at GZTCME, China (Python & Data Labeling)',
      },
    },
    {
      id: 'mq-5',
      image: '/images/gallery/moment-69.jpg',
      caption: {
        th: 'ผู้ช่วยสอนแล็บ Big Data ร่วมกับอาจารย์จากประเทศจีน',
        en: 'Student Assistant for Big Data Lab with Visiting Professors',
      },
    },
    {
      id: 'mq-6',
      image: '/images/projects/pdpa-infographic.jpg',
      caption: {
        th: 'รองชนะเลิศอันดับ 1 PDPA Data Visualization — GE DAY 2568',
        en: '1st Runner-Up PDPA Data Visualization — GE DAY 2025',
      },
    },
    {
      id: 'mq-7',
      image: '/images/projects/netzero-infographic.jpg',
      caption: {
        th: 'รองชนะเลิศอันดับ 2 NET ZERO Campus Innovation',
        en: '2nd Runner-Up NET ZERO Campus Innovation',
      },
    },
    {
      id: 'mq-8',
      image: '/images/gallery/moment-06.jpg',
      caption: {
        th: 'เตรียม Pitch รอบชิง YMID Hub Hackathon 2026',
        en: 'Preparing Pitch Deck at YMID Hub Hackathon 2026',
      },
    },
    {
      id: 'mq-9',
      image: '/images/gallery/moment-14.jpg',
      caption: {
        th: 'เผยแพร่ผลงานผ่านรายการข่าวช่อง Amarin TV',
        en: 'Featured on Amarin TV National News',
      },
    },
    {
      id: 'mq-10',
      image: '/images/gallery/moment-51.jpg',
      caption: {
        th: 'ลงมือบัดกรีและต่อวงจรฮาร์ดแวร์ที่ประเทศจีน',
        en: 'Hardware & Soldering Lab in China',
      },
    },
    {
      id: 'mq-11',
      image: '/images/gallery/moment-44.jpg',
      caption: {
        th: 'นำเสนอผลงานบนเวที VRU Sustainability & Showcase',
        en: 'Presenting at VRU Sustainability & Showcase',
      },
    },
    {
      id: 'mq-12',
      image: '/images/gallery/moment-05.jpg',
      caption: {
        th: 'รองชนะเลิศอันดับ 2 VRU AI Prompt Mini Hackathon 2024',
        en: '2nd Runner-Up VRU AI Prompt Mini Hackathon 2024',
      },
    },
    {
      id: 'mq-13',
      image: '/images/gallery/moment-48.jpg',
      caption: {
        th: 'รองชนะเลิศอันดับ 2 โครงงานสบู่อุ่นใจ — GE DAY 2567',
        en: '2nd Runner-Up Upcycled Coffee Soap — GE DAY 2024',
      },
    },
    {
      id: 'mq-14',
      image: '/images/gallery/moment-20.jpg',
      caption: {
        th: 'ศึกษาดูงานด้านเทคโนโลยี ณ บมจ. โทรคมนาคมแห่งชาติ (NT)',
        en: 'Tech Industry Study Visit at National Telecom (NT)',
      },
    },
    {
      id: 'mq-15',
      image: '/images/gallery/moment-31.jpg',
      caption: {
        th: 'ศึกษาดูงาน ณ สำนักงานใหญ่ธนาคารไทยพาณิชย์ (SCB)',
        en: 'Tech Industry Study Visit at SCB Head Office',
      },
    },
    {
      id: 'mq-16',
      image: '/images/gallery/moment-68.jpg',
      caption: {
        th: 'ทีมงานฝึกอบรม Jingshi Institute (Big Data Technology)',
        en: 'Jingshi Institute Big Data Workshop Team',
      },
    },
    {
      id: 'mq-17',
      image: '/images/projects/smart-blind-stick.jpg',
      caption: {
        th: 'รับรางวัลไม้เท้าอัจฉริยะ — Productive Learning 2568',
        en: 'Smart Blind Stick Award — Productive Learning 2025',
      },
    },
    {
      id: 'mq-18',
      image: '/images/gallery/moment-94.jpg',
      caption: {
        th: 'ลงพื้นที่สัมภาษณ์ปัญหาชุมชน (Social Engineer)',
        en: 'Field Interviews with Local Community (Social Engineer)',
      },
    },
  ],
};
