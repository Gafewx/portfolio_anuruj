import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    title: "Boothbox Web Application",
    slug: "boothbox",
    description:
      "BoothBox เป็นเว็บแอปพลิเคชันสำหรับบริหารจัดการการเช่าอุปกรณ์จัดงานอีเวนต์ โดยมีวัตถุประสงค์เพื่อช่วยให้ผู้ใช้งานสามารถค้นหา จัดการสินค้า และดำเนินการเช่าอุปกรณ์ได้สะดวกยิ่งขึ้น",
    url: "https://boothbox.in.th/",
    github: "https://github.com/Gafewx",
    image: "/boothbox_banner.png",
    techStack: ["Next.js", "React", "TypeScript", "Ant Design", "Tailwind CSS", "NestJS", "TypeORM", "PostgreSQL", "JWT"],
    role: "Frontend Developer Internship",
    featured: true,
    year: 2025,
    caseStudy: {
      overview:
        "BoothBox เป็นเว็บแอปพลิเคชันสำหรับบริหารจัดการการเช่าอุปกรณ์จัดงานอีเวนต์ โดยมีวัตถุประสงค์เพื่อช่วยให้ผู้ใช้งานสามารถค้นหา จัดการสินค้า และดำเนินการเช่าอุปกรณ์ได้สะดวกยิ่งขึ้น ระหว่างการฝึกงาน ผมรับผิดชอบการพัฒนา Frontend เป็นหลัก และมีส่วนร่วมในการพัฒนา Backend บางส่วน โดยช่วยสร้างและปรับปรุง RESTful APIs ด้วย NestJS รวมถึงทำงานร่วมกับทีมภายใต้กระบวนการ Agile Scrum",
      problem:
        "การบริหารจัดการการเช่าอุปกรณ์จัดงานมีข้อมูลจำนวนมาก ทั้งสินค้า ราคา โปรโมชัน และข้อมูลการเช่า หากดำเนินการด้วยกระบวนการที่แยกส่วนหรือจัดการด้วยวิธีเดิม จะทำให้การค้นหาข้อมูล การอัปเดตสินค้า และการจัดการโปรโมชันทำได้ยาก ส่งผลให้การทำงานไม่มีประสิทธิภาพและประสบการณ์ของผู้ใช้งานไม่ราบรื่น",
      solution:
        "BoothBox ถูกพัฒนาขึ้นเพื่อเป็นเว็บแอปพลิเคชันสำหรับบริหารจัดการธุรกิจเช่าอุปกรณ์จัดงานแบบครบวงจร โดยมีทั้ง เว็บไซต์สำหรับผู้ใช้งาน และ ระบบ Admin สำหรับจัดการข้อมูลภายในองค์กร ระบบ Admin รองรับการจัดการสินค้า ราคา โปรโมชัน คำสั่งซื้อ และข้อมูลที่เกี่ยวข้องผ่านหน้าจอที่ใช้งานง่าย พร้อมเชื่อมต่อ RESTful APIs เพื่อให้ข้อมูลอัปเดตแบบเรียลไทม์ ช่วยลดขั้นตอนการทำงาน เพิ่มความถูกต้องของข้อมูล และทำให้การบริหารจัดการระบบมีประสิทธิภาพมากยิ่งขึ้น",
      keyFeatures: [
        "จัดการข้อมูลสินค้า เช่น เพิ่ม ลบ แก้ไข และแสดงรายละเอียดสินค้า",
        "รองรับการกำหนดราคาและโปรโมชัน เพื่อให้สามารถบริหารจัดการแคมเปญและส่วนลดได้ง่าย",
        "รองรับการเข้าสู่ระบบและกำหนดสิทธิ์การใช้งานตามบทบาทผู้ใช้",
        "รองรับการใช้งานบน Desktop, Tablet และ Mobile เพื่อให้ผู้ใช้งานได้รับประสบการณ์ที่ดี",
        "จัดการช่วงเวลาการเช่าและตรวจสอบสถานะการใช้งาน",
        "แสดงข้อมูลสรุปและสถิติสำคัญของระบบ",
        "เชื่อมต่อข้อมูลระหว่าง Frontend และ Backend ผ่าน RESTful APIs เพื่อให้ข้อมูลอัปเดตอย่างถูกต้องและรวดเร็ว",
        "ระบบหลังบ้านสำหรับผู้ดูแลในการจัดการสินค้า ราคา โปรโมชัน และข้อมูลต่าง ๆ ของระบบผ่านหน้าจอที่ใช้งานง่าย",
      ],
      lessons:
        "โปรเจกต์นี้ช่วยให้ผมเข้าใจการพัฒนาเว็บแอปพลิเคชันในสภาพแวดล้อมการทำงานจริง ตั้งแต่การพัฒนา Frontend ด้วย Next.js และ TypeScript การเชื่อมต่อและพัฒนา RESTful APIs ด้วย Node.js และ NestJS ไปจนถึงการจัดการฐานข้อมูล ทั้งการทำ CRUD การออกแบบและกำหนด Database Constraints เพื่อรักษาความถูกต้องของข้อมูล รวมถึงการปรับปรุง Query เพื่อเพิ่มประสิทธิภาพของระบบ นอกจากนี้ยังได้เรียนรู้การทำงานร่วมกับทีมภายใต้กระบวนการ Agile Scrum ซึ่งช่วยเสริมทั้งทักษะด้านเทคนิคและการทำงานร่วมกันอย่างมีประสิทธิภาพ",
    },
  },
  {
    title: "ScoutIt Web Application",
    slug: "scoutit",
    description:
      "ScoutIt คือแพลตฟอร์ม e-commerce สำหรับสินค้า IT ที่ออกแบบให้ผู้ใช้ค้นหา เปรียบเทียบ และสั่งซื้อสินค้าได้ง่าย พร้อมระบบตะกร้า สมาชิก คำสั่งซื้อ รีวิว และการจัดการหลังบ้านผ่าน API ที่รองรับการขยายต่อในอนาคต",
    url: "https://scoutit-frontend-one.vercel.app/",
    github: "https://github.com/Gafewx",
    image: "/scoutit_banner.png",
    techStack: ["Next.js", "React", "TypeScript", "Ant Design", "Tailwind CSS", "NestJS", "TypeORM", "PostgreSQL", "JWT"],
    role: "Full Stack Developer",
    featured: false,
    year: 2026,
    caseStudy: {
      overview:
        "ScoutIt คือแพลตฟอร์ม e-commerce สำหรับสินค้า IT ที่ช่วยให้ผู้ใช้สามารถเลือกดูสินค้า ดูรายละเอียดสเปก จัดการตะกร้าสินค้า และสั่งซื้อสินค้าได้ผ่านขั้นตอนการใช้งานที่ครบถ้วน โปรเจกต์นี้ถูกออกแบบให้มีโครงสร้างทั้ง frontend และ backend ที่สามารถขยายต่อได้ โดยครอบคลุมฟีเจอร์หลักของระบบซื้อขายออนไลน์ เช่น ระบบสมาชิก การจัดการสินค้า ตะกร้าสินค้า คำสั่งซื้อ รีวิว wishlist การชำระเงิน การจัดส่ง และระบบที่เกี่ยวข้องกับคลังสินค้า ในโปรเจกต์นี้ ผมรับผิดชอบการออกแบบและพัฒนาโครงสร้างของแอปพลิเคชันทั้งฝั่ง frontend และ backend โดยใช้ Next.js, TypeScript, NestJS, TypeORM และ PostgreSQL",
      problem:
        "ผู้ใช้ที่ต้องการซื้อสินค้า IT มักต้องเปรียบเทียบรายละเอียดสินค้า เช่น สเปก ราคา แบรนด์ และรีวิว ก่อนตัดสินใจซื้อ ScoutIt จึงถูกออกแบบให้เป็นระบบที่ช่วยให้ผู้ใช้ค้นหาสินค้า ดูข้อมูลสินค้าอย่างเป็นระบบ เพิ่มสินค้าเข้าตะกร้า และดำเนินการสั่งซื้อได้ใน flow เดียว",
      solution:
        "ScoutIt แก้ปัญหาการซื้อสินค้า IT ออนไลน์โดยออกแบบระบบให้ผู้ใช้สามารถค้นหา ดูรายละเอียด จัดการตะกร้า และสั่งซื้อสินค้าได้ใน flow เดียว ฝั่ง frontend ใช้ Next.js, React และ TypeScript เพื่อสร้าง UI ที่ใช้งานง่ายและแยก component ชัดเจน ส่วน backend ใช้ NestJS, TypeORM และ PostgreSQL โดยวางโครงสร้างแบบ modular เพื่อรองรับฟีเจอร์หลักของ e-commerce เช่น authentication, products, cart, orders, reviews, payments, shipments และ stock management",
      keyFeatures: [
        "ผู้ใช้สามารถเลือกดู ค้นหา และกรองสินค้า IT ตามหมวดหมู่หรือข้อมูลที่ต้องการ",
        "แสดงรายละเอียดสินค้า รูปภาพ ราคา และสเปก เพื่อช่วยในการตัดสินใจก่อนซื้อ",
        "รองรับการสมัครสมาชิก เข้าสู่ระบบ และจัดการสถานะผู้ใช้",
        "ระบบสมาชิก พร้อมฟังก์ชันสมัครสมาชิก เข้าสู่ระบบ และจัดการสถานะผู้ใช้ด้วย authentication",
        "ผู้ใช้สามารถเพิ่มสินค้า ลบสินค้า และปรับจำนวนสินค้าในตะกร้าได้",
        "รองรับการสร้างคำสั่งซื้อและจัดเก็บข้อมูลรายการสินค้าที่สั่งซื้อ",
        "ผู้ใช้สามารถบันทึกสินค้าที่สนใจและรีวิวสินค้าได้",
        "วางโครงสร้าง backend สำหรับรองรับการชำระเงินและการจัดส่ง",
        "ออกแบบระบบคลังสินค้าเพื่อรองรับการจัดการ stock และการขยายระบบในอนาคต",
      ],
      lessons:
        "จากการพัฒนา ScoutIt ผมได้เรียนรู้การออกแบบระบบ e-commerce แบบ full-stack ตั้งแต่การวางโครงสร้าง frontend, การแยก component และ service layer, การจัดการ state ของตะกร้าสินค้า ไปจนถึงการออกแบบ backend API ให้รองรับ workflow หลักของระบบซื้อขายออนไลน์ เช่น สินค้า ผู้ใช้ คำสั่งซื้อ การชำระเงิน การจัดส่ง และคลังสินค้า โปรเจกต์นี้ช่วยให้ผมเข้าใจการเชื่อมต่อระหว่าง frontend และ backend มากขึ้น รวมถึงการออกแบบ database entity, การใช้ authentication ด้วย JWT, การจัดโครงสร้าง NestJS แบบ module-based และการคิดระบบให้สามารถขยายฟีเจอร์เพิ่มเติมได้ในอนาคต",
    },
  },
  {
    title: "Bandmate Web Application",
    slug: "bandmate",
    description:
      "Bandmate คือเว็บแอปสำหรับนักดนตรีและเจ้าของห้องซ้อม/สถานที่ดนตรี ช่วยให้ผู้ใช้ค้นหานักดนตรี จัดการวง จองห้องซ้อม พูดคุยในวง จัด setlist และติดตาม booking ได้ในที่เดียว",
    url: "https://bandmate-frontend.vercel.app/",
    github: "https://github.com/Gafewx",
    image: "/bandmate_banner.png",
    techStack: ["Next.js", "React", "TypeScript", "NestJS", "MySQL", "TypeORM", "Socket.IO"],
    role: "Full Stack Developer",
    featured: false,
    year: 2025,
    caseStudy: {
      overview:
        "Bandmate คือเว็บแอปแบบ Full-stack สำหรับนักดนตรี วงดนตรี และเจ้าของห้องซ้อม ที่ช่วยรวมขั้นตอนสำคัญในการทำงานร่วมกันของวงไว้ในแพลตฟอร์มเดียว เช่น การสร้างโปรไฟล์นักดนตรี การค้นหาหรือจับคู่สมาชิกวง การจัดการวง การพูดคุยแบบ real-time การจองห้องซ้อม การจัด setlist และการติดตามสถานะการจอง ในโปรเจกต์นี้ ผมรับบทบาทเป็น Full-stack Developer โดยพัฒนาฝั่ง Frontend ด้วย Next.js, React และ TypeScript ส่วน Backend ใช้ NestJS ร่วมกับ MySQL, TypeORM และ Socket.IO ระบบถูกออกแบบแยกเป็นหลายโมดูลตามฟีเจอร์หลัก เช่น users, bands, bookings, rooms, chats, schedules, setlists, reviews และ notifications เพื่อให้โค้ดดูแลรักษาง่ายและสามารถขยายฟีเจอร์เพิ่มเติมได้ในอนาคต",
      problem:
        "นักดนตรีมักต้องใช้หลายช่องทางในการหาสมาชิกวง คุยงาน นัดซ้อม จองห้อง และจัดลิสต์เพลง ทำให้ข้อมูลกระจัดกระจายและติดตามยาก Bandmate ถูกออกแบบมาเพื่อลดความยุ่งยากนี้ โดยรวม workflow สำคัญของวงดนตรีไว้ในแพลตฟอร์มเดียว",
      solution:
        "Bandmate ช่วยรวบรวมการทำงานของนักดนตรีไว้ในแพลตฟอร์มเดียว ตั้งแต่การค้นหาสมาชิกวง สร้างและจัดการวง พูดคุยแบบ real-time จองห้องซ้อม ไปจนถึงจัด setlist ทำให้การทำงานร่วมกันของวงเป็นระบบและสะดวกขึ้น ระบบยังรองรับเจ้าของห้องซ้อมในการจัดการห้องและติดตามรายการจอง ช่วยให้ทั้งนักดนตรีและเจ้าของห้องซ้อมใช้งานร่วมกันได้ง่ายในที่เดียว.",
      keyFeatures: [
        "สร้างโปรไฟล์นักดนตรีและแสดงทักษะ/ความถนัด",
        "ค้นหาและจับคู่สมาชิกวง",
        "สร้างวงและจัดการสมาชิกในวง",
        "แชตแบบ real-time ภายในวง",
        "จองห้องซ้อมและติดตามสถานะการจอง",
        "จัดการ setlist สำหรับการซ้อมหรือการแสดง",
        "ระบบแจ้งเตือนและ dashboard สำหรับดูภาพรวม",
      ],
      lessons:
        "จากโปรเจกต์ Bandmate ผมได้เรียนรู้การพัฒนาเว็บแอปแบบ Full-stack ที่มีหลายระบบเชื่อมต่อกัน เช่น ระบบผู้ใช้ วงดนตรี การจองห้องซ้อม แชต และ setlist โดยใช้ Next.js, React, TypeScript, NestJS, MySQL และ TypeORM ผมได้ฝึกออกแบบ backend แบบแยก module ตามฟีเจอร์ ทำให้โค้ดเป็นระบบและดูแลรักษาง่ายขึ้น รวมถึงได้เรียนรู้การทำ real-time chat ด้วย Socket.IO และการออกแบบ workflow ของระบบ booking ให้เชื่อมต่อกับผู้ใช้หลายประเภทได้อย่างเหมาะสม.",
    },
  },
  {
    title: "SmartCarPark Web Application",
    slug: "smartcarpark",
    description:
      "SmartCarPark คือเว็บแอปสำหรับบริหารลานจอดรถอัจฉริยะ ช่วยให้ผู้ใช้ตรวจสอบที่จอดว่าง จองที่จอด ลงทะเบียนรถ และจัดการข้อมูลการจอดผ่านระบบออนไลน์ พร้อมรองรับการเชื่อมต่อ IoT และฐานข้อมูล MySQL.",
    url: "https://smartpark-api-neo0.onrender.com/",
    github: "https://github.com/Gafewx",
    image: "/smartpark_banner.png",
    techStack: ["Python Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    role: "Developer",
    featured: false,
    year: 2024,
    caseStudy: {
      overview:
        "SmartCarPark เป็นระบบบริหารจัดการลานจอดรถอัจฉริยะ ช่วยให้ผู้ใช้ตรวจสอบสถานะที่จอด จองที่จอด ลงทะเบียนรถ ชำระค่าบริการ และจัดการข้อมูลการเข้าออกได้ผ่านเว็บแอปพลิเคชัน โดยระบบเชื่อมต่อกับฐานข้อมูล MySQL และรองรับการทำงานร่วมกับอุปกรณ์ IoT สำหรับควบคุมสถานะช่องจอด",
      problem:
        "ในลานจอดรถทั่วไป ผู้ใช้มักไม่สามารถรู้ล่วงหน้าได้ว่ามีที่จอดว่างหรือไม่ ทำให้เสียเวลาในการวนหาที่จอดและเกิดความไม่สะดวก โดยเฉพาะในช่วงเวลาที่มีรถจำนวนมาก ขณะเดียวกันผู้ดูแลลานจอดยังต้องจัดการข้อมูลการเข้าออก การจอง สถานะช่องจอด และค่าบริการด้วยวิธี manual ซึ่งอาจทำให้ข้อมูลคลาดเคลื่อน อัปเดตสถานะไม่ทันเวลา และเกิดปัญหาการจองซ้ำได้",
      solution:
        "SmartCarPark ถูกพัฒนาขึ้นเพื่อแก้ปัญหาการจัดการลานจอดรถแบบ manual โดยให้ผู้ใช้สามารถตรวจสอบสถานะที่จอดว่าง จองที่จอด ลงทะเบียนรถ และดูข้อมูลการจอดผ่านเว็บแอปพลิเคชันได้แบบสะดวกขึ้น ระบบช่วยอัปเดตสถานะช่องจอด จัดเก็บข้อมูลการเข้าออก คำนวณค่าบริการ และลดโอกาสเกิดข้อมูลผิดพลาดหรือการจองซ้ำ พร้อมรองรับการเชื่อมต่อกับอุปกรณ์ IoT เพื่อให้การจัดการลานจอดรถมีความแม่นยำและเป็นระบบมากขึ้น",
      keyFeatures: [
        "ตรวจสอบสถานะที่จอดว่างแบบออนไลน์",
        "ระบบจองที่จอดรถล่วงหน้า",
        "ลงทะเบียนผู้ใช้และข้อมูลรถยนต์",
        "บันทึกเวลาเข้า-ออกของรถ",
        "คำนวณค่าบริการจอดรถ",
        "ระบบชำระเงิน / แสดง QR Code",
        "รองรับการเชื่อมต่อ IoT เพื่ออัปเดตสถานะช่องจอด",
        "ระบบ OTP สำหรับยืนยันตัวตนผู้ใช้",
      ],
      lessons:
        "จากการพัฒนาโปรเจกต์ SmartCarPark ผมได้เรียนรู้การสร้างระบบเว็บแอปพลิเคชันแบบ Full Stack ร่วมกับอุปกรณ์ IoT โดยใช้ Flask, MySQL, HTML, CSS และ JavaScript สำหรับฝั่งเว็บ และส่วน IoT ผมใช้เซ็นเซอร์ Ultrasonic กับ Infrared ในการตรวจจับสถานะของช่องจอดรถ ทำให้เข้าใจการทำงานร่วมกันระหว่างซอฟต์แวร์ ฐานข้อมูล และฮาร์ดแวร์มากขึ้น นอกจากนี้ยังได้ฝึกออกแบบระบบจองที่จอด การจัดการข้อมูลผู้ใช้ รถยนต์ สถานะช่องจอด และประวัติการเข้าออก เพื่อให้ระบบสามารถนำไปประยุกต์ใช้กับสถานการณ์จริงได้",
    },
  },
  // {
  //   title: "Apex UI",
  //   slug: "apex-ui",
  //   description:
  //     "Open-source React component library with 40+ accessible, composable components and full Storybook documentation.",
  //   url: "https://apex-ui.dev",
  //   github: "https://github.com/anuruj/apex-ui",
  //   image: "https://picsum.photos/seed/apex-ui-component-library/800/600",
  //   techStack: ["React", "TypeScript", "Radix UI", "Storybook"],
  //   role: "Creator",
  //   featured: false,
  //   year: 2024,
  //   caseStudy: {
  //     overview:
  //       "Apex UI is an open-source React component library offering 40+ accessible, composable UI primitives. It sits on top of Radix UI for unstyled accessibility primitives and provides opinionated, consistent styling out of the box.",
  //     problem:
  //       "Teams building internal tools kept reinventing the same components — modals, dropdowns, form elements — without a consistent design language or built-in accessibility. Off-the-shelf libraries felt too opinionated to customize.",
  //     solution:
  //       "Built an abstraction layer on Radix UI that adds design tokens, variant-based styling, and a consistent prop API. Every component ships with keyboard navigation, ARIA roles, and focus management built in. Storybook documents every variant and interaction.",
  //     keyFeatures: [
  //       "40+ composable, accessible components",
  //       "Variant-based styling with TypeScript-safe props",
  //       "Full keyboard navigation and ARIA compliance",
  //       "Storybook documentation with live interaction demos",
  //       "Dark mode supported via CSS custom properties",
  //     ],
  //     lessons:
  //       "Designing a component API is harder than building the components. I spent most of the time iterating on prop naming, composition patterns, and how to give consumers enough flexibility without exposing implementation details that would become breaking changes.",
  //   },
  // },
  // {
  //   title: "Wander App",
  //   slug: "wander-app",
  //   description:
  //     "Travel planning web app with interactive maps, itinerary builder, and location-based hotel & activity recommendations.",
  //   url: "https://wander-app.vercel.app",
  //   image: "https://picsum.photos/seed/wander-travel-planning/800/600",
  //   techStack: ["Next.js", "Mapbox GL", "TypeScript", "Tailwind CSS"],
  //   role: "Frontend Developer",
  //   featured: false,
  //   year: 2023,
  //   caseStudy: {
  //     overview:
  //       "Wander is a travel planning web app that combines interactive maps with an itinerary builder. Users drop pins, add notes, reorder stops, and get location-based recommendations — all in one cohesive interface.",
  //     problem:
  //       "Travel planning is split across too many tools: Google Maps for directions, spreadsheets for itineraries, and separate apps for bookings. The goal was a single, shareable planning canvas for a full trip.",
  //     solution:
  //       "Integrated Mapbox GL JS for the interactive map layer. Itinerary state is managed in a drag-and-drop list that syncs with map pins bidirectionally. The entire plan is serializable to JSON and shareable via a URL.",
  //     keyFeatures: [
  //       "Interactive Mapbox GL map with custom pin markers",
  //       "Drag-and-drop itinerary builder synced to map",
  //       "Location search with autocomplete via Mapbox Geocoding API",
  //       "Share-by-URL with compressed JSON state",
  //       "Mobile-first layout with touch-optimized interactions",
  //     ],
  //     lessons:
  //       "Working with WebGL-based maps introduced me to performance considerations I had not encountered before — clustering, viewport culling, and debouncing map events are all critical for smooth UX. I also learned how to serialize complex nested state into a compact URL-safe format.",
  //   },
  // },
];
