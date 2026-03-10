// Mock data for World Mission High School Website

export const schoolInfo = {
  name: "World Mission High School",
  shortName: "WMHS",
  motto: "Transforming Lives Through Education",
  phone: "+250 788 123 456",
  email: "info@wmhs.rw",
  address: "P.O. Box 1234, Kigali, Rwanda",
  foundedYear: 2005,
};

export const heroContent = {
  title: "Welcome to World Mission High School",
  subtitle: "Transforming Lives Through Education",
  description: "Providing quality education that nurtures academic excellence, spiritual growth, and community impact. Join us in shaping the leaders of tomorrow.",
  cta: { primary: "Apply Now", secondary: "Learn More" },
};

export const quickStats = [
  { value: "500+", label: "Students Enrolled" },
  { value: "50+", label: "Qualified Teachers" },
  { value: "95%", label: "Graduation Rate" },
  { value: "18", label: "Years of Excellence" },
];

export const featuredPrograms = [
  {
    id: 1,
    title: "Information Technology",
    description: "Learn cutting-edge IT skills including programming, networking, and database management.",
    icon: "💻",
  },
  {
    id: 2,
    title: "Electrical Installation",
    description: "Master electrical systems installation, maintenance, and safety protocols.",
    icon: "⚡",
  },
  {
    id: 3,
    title: "Hospitality & Tourism",
    description: "Develop skills in hotel management, culinary arts, and tourism services.",
    icon: "🏨",
  },
  {
    id: 4,
    title: "Agriculture",
    description: "Modern farming techniques, agribusiness, and sustainable agriculture practices.",
    icon: "🌾",
  },
];

export const newsArticles = [
  {
    id: 1,
    title: "WMHS Students Excel in National Examinations",
    excerpt: "Our students achieved outstanding results in the 2025 national examinations, with a 95% pass rate.",
    date: "2026-02-01",
    category: "Academics",
    image: "/images/news/exam-results.jpg",
  },
  {
    id: 2,
    title: "Annual Science Fair 2026",
    excerpt: "Students showcase innovative projects at our annual science fair, demonstrating practical applications of STEM education.",
    date: "2026-01-28",
    category: "Events",
    image: "/images/news/science-fair.jpg",
  },
  {
    id: 3,
    title: "Community Outreach Program",
    excerpt: "WMHS students participate in community service, helping to build homes and support local families.",
    date: "2026-01-20",
    category: "Community",
    image: "/images/news/community.jpg",
  },
  {
    id: 4,
    title: "New Partnership with Tech Company",
    excerpt: "We are excited to announce a new partnership that will provide students with internship opportunities.",
    date: "2026-01-15",
    category: "Partnership",
    image: "/images/news/partnership.jpg",
  },
];

export const staffMembers = [
  {
    id: 1,
    name: "Dr. Jean-Pierre Habimana",
    role: "Head Teacher / Principal",
    department: "Administration",
    image: "/images/staff/principal.jpg",
    qualifications: "PhD in Educational Leadership",
  },
  {
    id: 2,
    name: "Mrs. Grace Uwimana",
    role: "Deputy Head Teacher",
    department: "Administration",
    image: "/images/staff/deputy.jpg",
    qualifications: "M.Ed in Curriculum Development",
  },
  {
    id: 3,
    name: "Mr. Emmanuel Nshimiyimana",
    role: "Head of IT Department",
    department: "TVET - IT",
    image: "/images/staff/it-head.jpg",
    qualifications: "BSc Computer Science, Cisco Certified",
  },
  {
    id: 4,
    name: "Mrs. Patricia Mukamana",
    role: "Head of Sciences",
    department: "Sciences",
    image: "/images/staff/science-head.jpg",
    qualifications: "MSc Physics, PGDE",
  },
  {
    id: 5,
    name: "Mr. Olivier Bizimungu",
    role: "Head of Languages",
    department: "Languages",
    image: "/images/staff/languages-head.jpg",
    qualifications: "MA English Literature",
  },
  {
    id: 6,
    name: "Mr. François Ndayisaba",
    role: "Chaplain",
    department: "Spiritual Life",
    image: "/images/staff/chaplain.jpg",
    qualifications: "Bachelor of Theology",
  },
];

export const tvetPrograms = [
  {
    id: 1,
    title: "Information Technology",
    level: "Level 3-5",
    duration: "3 years",
    description: "Comprehensive training in computer hardware, software development, networking, and database management. Students gain hands-on experience with modern technologies and industry-standard certifications.",
    careers: ["Software Developer", "Network Administrator", "IT Support Specialist", "Database Administrator"],
    requirements: ["S3 Certificate or equivalent", "Basic computer skills", "Mathematics aptitude"],
  },
  {
    id: 2,
    title: "Electrical Installation",
    level: "Level 3-5",
    duration: "3 years",
    description: "Learn electrical systems installation, maintenance, and repair. Includes residential, commercial, and industrial electrical work with emphasis on safety and modern standards.",
    careers: ["Electrician", "Electrical Technician", "Maintenance Engineer", "Electrical Contractor"],
    requirements: ["S3 Certificate or equivalent", "Basic mathematics", "Physical fitness"],
  },
  {
    id: 3,
    title: "Hospitality & Tourism",
    level: "Level 3-5",
    duration: "3 years",
    description: "Training in hotel management, front office operations, culinary arts, and tourism services. Includes internship opportunities at leading hotels.",
    careers: ["Hotel Manager", "Restaurant Manager", "Tour Guide", "Event Coordinator"],
    requirements: ["S3 Certificate or equivalent", "Good communication skills", "Customer service orientation"],
  },
  {
    id: 4,
    title: "Agriculture",
    level: "Level 3-5",
    duration: "3 years",
    description: "Modern farming techniques, crop production, animal husbandry, and agribusiness management. Focus on sustainable and profitable agricultural practices.",
    careers: ["Farm Manager", "Agricultural Extension Officer", "Agribusiness Entrepreneur", "Agricultural Technician"],
    requirements: ["S3 Certificate or equivalent", "Interest in farming", "Biology background preferred"],
  },
];

export const feeStructure = {
  tuitionPerTerm: 150000,
  boardingPerTerm: 120000,
  registrationFee: 50000,
  uniformFee: 35000,
  examFee: 25000,
  currency: "RWF",
  terms: 3,
  paymentMethods: ["Bank Transfer", "Mobile Money (MTN/Airtel)", "Cash at School Office"],
};

export const admissionRequirements = [
  "Completed application form",
  "Copy of S3 Certificate or equivalent",
  "Birth certificate or national ID",
  "4 passport-size photos",
  "Medical certificate",
  "Previous school report cards",
  "Recommendation letter from previous school",
];

export const timetable = {
  weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  periods: [
    { time: "6:00 AM - 6:30 AM", activity: "Morning Devotion" },
    { time: "6:30 AM - 7:30 AM", activity: "Breakfast" },
    { time: "7:30 AM - 8:30 AM", activity: "Period 1" },
    { time: "8:30 AM - 9:30 AM", activity: "Period 2" },
    { time: "9:30 AM - 10:00 AM", activity: "Break" },
    { time: "10:00 AM - 11:00 AM", activity: "Period 3" },
    { time: "11:00 AM - 12:00 PM", activity: "Period 4" },
    { time: "12:00 PM - 1:30 PM", activity: "Lunch" },
    { time: "1:30 PM - 2:30 PM", activity: "Period 5" },
    { time: "2:30 PM - 3:30 PM", activity: "Period 6" },
    { time: "3:30 PM - 4:00 PM", activity: "Break" },
    { time: "4:00 PM - 5:00 PM", activity: "Sports / Activities" },
    { time: "5:00 PM - 7:00 PM", activity: "Prep / Study Time" },
    { time: "7:00 PM - 8:00 PM", activity: "Dinner" },
    { time: "8:00 PM - 9:00 PM", activity: "Evening Devotion" },
    { time: "9:30 PM", activity: "Lights Out" },
  ],
};

export const examSchedule = [
  { date: "2026-03-10", exam: "Mid-Term Examinations Begin", type: "Term 1" },
  { date: "2026-04-15", exam: "End of Term Examinations", type: "Term 1" },
  { date: "2026-06-20", exam: "Mid-Term Examinations", type: "Term 2" },
  { date: "2026-08-01", exam: "End of Term Examinations", type: "Term 2" },
  { date: "2026-10-15", exam: "National Mock Exams", type: "Term 3" },
  { date: "2026-11-20", exam: "Final Examinations", type: "Term 3" },
];

export const chapelSchedule = [
  { day: "Monday", time: "6:00 AM", type: "Morning Devotion", speaker: "Student Leaders" },
  { day: "Wednesday", time: "6:00 AM", type: "Chapel Service", speaker: "School Chaplain" },
  { day: "Friday", time: "6:00 AM", type: "Praise & Worship", speaker: "Worship Team" },
  { day: "Sunday", time: "9:00 AM", type: "Sunday Service", speaker: "Guest Speaker / Chaplain" },
];

export const galleryImages = [
  { id: 1, src: "/images/gallery/campus-1.jpg", alt: "School Campus", category: "Campus" },
  { id: 2, src: "/images/gallery/classroom-1.jpg", alt: "Modern Classrooms", category: "Academics" },
  { id: 3, src: "/images/gallery/lab-1.jpg", alt: "Science Laboratory", category: "Facilities" },
  { id: 4, src: "/images/gallery/sports-1.jpg", alt: "Sports Day", category: "Sports" },
  { id: 5, src: "/images/gallery/graduation-1.jpg", alt: "Graduation Ceremony", category: "Events" },
  { id: 6, src: "/images/gallery/community-1.jpg", alt: "Community Service", category: "Community" },
  { id: 7, src: "/images/gallery/chapel-1.jpg", alt: "Chapel Service", category: "Spiritual" },
  { id: 8, src: "/images/gallery/tech-lab-1.jpg", alt: "Computer Lab", category: "TVET" },
];

export const historyMilestones = [
  { year: 2005, title: "School Founded", description: "World Mission High School was established with a vision to provide quality Christian education." },
  { year: 2008, title: "First Graduation", description: "Our first cohort of students graduated with excellent national examination results." },
  { year: 2012, title: "TVET Programs Launched", description: "Introduction of Technical and Vocational Education programs to meet industry demands." },
  { year: 2015, title: "New Campus Expansion", description: "Completion of new dormitories and state-of-the-art science laboratories." },
  { year: 2018, title: "Partnership Program", description: "Established partnerships with international schools and organizations." },
  { year: 2022, title: "Digital Learning Initiative", description: "Launched comprehensive digital learning platform for all students." },
  { year: 2025, title: "20th Anniversary Celebration", description: "Celebrated two decades of transforming lives through education." },
];

export const jobOpenings = [
  {
    id: 1,
    title: "Mathematics Teacher",
    department: "Academics",
    type: "Full-time",
    deadline: "2026-03-15",
    requirements: ["Bachelor's degree in Mathematics or Education", "Teaching certification", "2+ years experience"],
  },
  {
    id: 2,
    title: "IT Instructor",
    department: "TVET",
    type: "Full-time",
    deadline: "2026-03-20",
    requirements: ["BSc in Computer Science", "Industry certifications (Cisco, CompTIA)", "3+ years experience"],
  },
  {
    id: 3,
    title: "Administrative Assistant",
    department: "Administration",
    type: "Full-time",
    deadline: "2026-03-10",
    requirements: ["Bachelor's degree in Business Administration", "Strong organizational skills", "Proficiency in MS Office"],
  },
];

export const partners = [
  { name: "Rwanda Education Board", type: "Government", logo: "/images/partners/reb.png" },
  { name: "TVET Authority", type: "Government", logo: "/images/partners/rdb.png" },
  { name: "World Vision Rwanda", type: "NGO", logo: "/images/partners/world-vision.png" },
  { name: "Microsoft Education", type: "Corporate", logo: "/images/partners/microsoft.png" },
];
