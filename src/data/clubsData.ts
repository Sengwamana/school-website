export type ClubKey =
  | "debate"
  | "robotics"
  | "environmental"
  | "music"
  | "community-service";

type ClubMeeting = {
  day: string;
  time: string;
  venue: string;
};

type ClubProject = {
  title: string;
  description: string;
  status: string;
};

type ClubLeader = {
  name: string;
  role: string;
  year: string;
  focus: string;
};

type ClubHighlight = {
  title: string;
  metric: string;
  description: string;
};

type ClubJourneyStep = {
  step: string;
  description: string;
};

type ClubEvent = {
  date: string;
  title: string;
  description: string;
};

export type ClubDetail = {
  slug: ClubKey;
  name: string;
  shortLabel: string;
  icon: string;
  heroImage: string;
  accentFrom: string;
  accentTo: string;
  category: string;
  summary: string;
  intro: string;
  advisor: string;
  membership: string;
  stats: { value: string; label: string }[];
  focusAreas: string[];
  whoShouldJoin: string[];
  memberJourney: ClubJourneyStep[];
  highlights: ClubHighlight[];
  meetings: ClubMeeting[];
  projects: ClubProject[];
  upcomingEvents: ClubEvent[];
  leaders: ClubLeader[];
};

export const clubsDetails: Record<ClubKey, ClubDetail> = {
  debate: {
    slug: "debate",
    name: "Debate & Public Speaking Club",
    shortLabel: "Debate Club",
    icon: "campaign",
    heroImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80",
    accentFrom: "#1d4ed8",
    accentTo: "#2563eb",
    category: "Leadership & Communication",
    summary:
      "A club for students who want to think critically, speak confidently, and defend ideas with clarity and respect.",
    intro:
      "The Debate & Public Speaking Club develops confident communicators through structured argument, speech practice, team debates, and competition preparation. Students learn research discipline, logical reasoning, respectful disagreement, and persuasive presentation.",
    advisor: "Ms. Alice Mukamana",
    membership: "42 active members",
    stats: [
      { value: "42", label: "Members" },
      { value: "2", label: "Weekly Sessions" },
      { value: "6", label: "Inter-School Events" },
      { value: "1", label: "Regional Trophy" },
    ],
    focusAreas: ["Argumentation", "Speech Writing", "Research", "Moderation"],
    whoShouldJoin: [
      "Students who enjoy research and structured discussion",
      "Learners building confidence in public speaking",
      "Students interested in law, leadership, media, or policy",
    ],
    memberJourney: [
      { step: "Observe", description: "New students attend a live club session and watch a moderated practice debate." },
      { step: "Train", description: "Members learn speaking structure, rebuttal flow, note-taking, and timing discipline." },
      { step: "Compete", description: "Prepared speakers join school assemblies, debate showcases, and inter-school events." },
    ],
    highlights: [
      {
        title: "Regional Debate Recognition",
        metric: "Top 3 finish",
        description: "The club reached the regional finals with strong team scores in argument quality and delivery.",
      },
      {
        title: "Assembly Speaking Program",
        metric: "18 speeches",
        description: "Club speakers regularly lead school-wide speech moments on ethics, citizenship, and leadership.",
      },
      {
        title: "Junior Coaching",
        metric: "12 mentees",
        description: "Senior members mentor younger students in research, speech writing, and stage confidence.",
      },
    ],
    meetings: [
      { day: "Tuesday", time: "4:30 PM - 5:45 PM", venue: "Humanities Hall" },
      { day: "Friday", time: "3:45 PM - 5:00 PM", venue: "Debate Room" },
    ],
    projects: [
      {
        title: "Inter-School Debate League",
        description: "Teams prepare weekly motions and compete against invited secondary schools in Kigali.",
        status: "Active season",
      },
      {
        title: "Student Speech Showcase",
        description: "Members deliver speeches on ethics, innovation, and civic responsibility during assembly events.",
        status: "Quarterly program",
      },
      {
        title: "Junior Speaker Mentorship",
        description: "Senior debaters coach younger students in confidence, structure, and stage delivery.",
        status: "Ongoing",
      },
    ],
    upcomingEvents: [
      {
        date: "2026-03-22",
        title: "Motion Practice Forum",
        description: "Members prepare and respond to current affairs motions under timed competition conditions.",
      },
      {
        date: "2026-04-05",
        title: "Inter-School Friendly Debate",
        description: "A joint debate day with invited schools focused on public policy and youth leadership themes.",
      },
      {
        date: "2026-04-19",
        title: "Speech Night",
        description: "Students present persuasive and inspirational speeches to peers, staff, and parents.",
      },
    ],
    leaders: [
      { name: "Diane Uwera", role: "President", year: "Senior 6", focus: "Senior debate strategy and speaker coaching" },
      { name: "Caleb Nshimiyimana", role: "Vice President", year: "Senior 5", focus: "Research briefs and motion analysis" },
      { name: "Aline Musoni", role: "Chief Moderator", year: "Senior 5", focus: "Session flow and public speaking workshops" },
    ],
  },
  robotics: {
    slug: "robotics",
    name: "Robotics & Innovation Club",
    shortLabel: "Robotics Club",
    icon: "precision_manufacturing",
    heroImage:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1600&q=80",
    accentFrom: "#0f766e",
    accentTo: "#14b8a6",
    category: "STEM & Innovation",
    summary:
      "A hands-on engineering club where students build, code, test, and present practical technology solutions.",
    intro:
      "The Robotics & Innovation Club gives students a project-based environment for problem-solving through electronics, coding, robotics kits, and rapid prototyping. Members collaborate on competitions, school demos, and practical automation challenges.",
    advisor: "Mr. Jean Paul Habimana",
    membership: "36 active members",
    stats: [
      { value: "36", label: "Members" },
      { value: "3", label: "Lab Sessions" },
      { value: "4", label: "Build Teams" },
      { value: "2", label: "Competition Awards" },
    ],
    focusAreas: ["Coding", "Electronics", "Design Thinking", "Prototype Testing"],
    whoShouldJoin: [
      "Students interested in coding, engineering, and experimentation",
      "Learners who like solving practical problems with technology",
      "Students who want experience in teamwork and prototyping",
    ],
    memberJourney: [
      { step: "Explore", description: "New members rotate through coding, electronics, and design stations." },
      { step: "Build", description: "Students join small teams to design, test, and improve working prototypes." },
      { step: "Showcase", description: "Finished projects are presented during demos, competitions, and innovation days." },
    ],
    highlights: [
      {
        title: "Prototype Challenge Wins",
        metric: "2 awards",
        description: "Student teams earned recognition for design quality and problem-solving in district STEM events.",
      },
      {
        title: "School Demo Projects",
        metric: "7 demos",
        description: "Members built and presented automation and sensor projects for staff, students, and visitors.",
      },
      {
        title: "Build Teams",
        metric: "4 active teams",
        description: "Students work in focused groups covering mechanics, coding, electronics, and presentations.",
      },
    ],
    meetings: [
      { day: "Monday", time: "4:00 PM - 5:30 PM", venue: "Innovation Lab" },
      { day: "Wednesday", time: "4:00 PM - 5:45 PM", venue: "Computer Lab 2" },
      { day: "Saturday", time: "9:00 AM - 11:00 AM", venue: "Maker Space" },
    ],
    projects: [
      {
        title: "Smart Irrigation Prototype",
        description: "Students are designing a low-cost sensor-driven watering system for school agriculture plots.",
        status: "Prototype stage",
      },
      {
        title: "Line-Following Robot Challenge",
        description: "Build teams test robot speed, precision, and obstacle recovery ahead of district STEM contests.",
        status: "Competition prep",
      },
      {
        title: "Tech Demo Day",
        description: "Members showcase student-built tools and automation ideas to parents and partner schools.",
        status: "Planned",
      },
    ],
    upcomingEvents: [
      {
        date: "2026-03-18",
        title: "Prototype Testing Review",
        description: "Teams present current builds and receive critique on reliability, safety, and usability.",
      },
      {
        date: "2026-04-02",
        title: "District STEM Exhibition",
        description: "Selected projects will represent WMHS in a regional exhibition for student innovation.",
      },
      {
        date: "2026-04-16",
        title: "Parent Demo Evening",
        description: "Members explain their engineering process and live-demo working prototypes.",
      },
    ],
    leaders: [
      { name: "Samuel Irakoze", role: "Club Captain", year: "Senior 6", focus: "Hardware integration and team coordination" },
      { name: "Claudine Umutesi", role: "Project Lead", year: "Senior 5", focus: "Prototype testing and presentation" },
      { name: "Kevin Ndayambaje", role: "Code Lead", year: "Senior 4", focus: "Sensors, control logic, and debugging" },
    ],
  },
  environmental: {
    slug: "environmental",
    name: "Environmental Action Club",
    shortLabel: "Environmental Club",
    icon: "eco",
    heroImage:
      "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1600&q=80",
    accentFrom: "#166534",
    accentTo: "#22c55e",
    category: "Sustainability & Service",
    summary:
      "Students lead practical sustainability work through campus greening, waste reduction, and community action.",
    intro:
      "The Environmental Action Club helps students turn environmental awareness into visible work. Members organize tree planting, campus cleanup systems, recycling campaigns, and outreach activities that build long-term stewardship habits.",
    advisor: "Mrs. Grace Uwimana",
    membership: "51 active members",
    stats: [
      { value: "51", label: "Members" },
      { value: "500+", label: "Trees Planted" },
      { value: "8", label: "Campus Projects" },
      { value: "3", label: "Community Drives" },
    ],
    focusAreas: ["Tree Planting", "Waste Sorting", "Awareness Campaigns", "Campus Care"],
    whoShouldJoin: [
      "Students who care about sustainability and environmental responsibility",
      "Learners who enjoy practical outdoor service projects",
      "Students interested in climate action, conservation, and awareness work",
    ],
    memberJourney: [
      { step: "Learn", description: "Members start with environmental awareness, waste sorting, and campaign planning." },
      { step: "Serve", description: "Students join cleanup, planting, and recycling projects across campus and community." },
      { step: "Lead", description: "Experienced members run awareness drives and coordinate class participation." },
    ],
    highlights: [
      {
        title: "Campus Greening",
        metric: "500+ trees",
        description: "The club has led visible tree planting and maintenance projects throughout the school grounds.",
      },
      {
        title: "Waste Sorting Rollout",
        metric: "8 stations",
        description: "Students designed and placed sorting points to improve recycling and campus cleanliness.",
      },
      {
        title: "Community Drives",
        metric: "3 major drives",
        description: "Members worked with local partners on neighborhood cleanup and environmental awareness days.",
      },
    ],
    meetings: [
      { day: "Wednesday", time: "4:15 PM - 5:30 PM", venue: "Science Block Garden" },
      { day: "Saturday", time: "8:30 AM - 10:30 AM", venue: "Campus Grounds" },
    ],
    projects: [
      {
        title: "Green Campus Week",
        description: "Students run campus cleaning, environmental talks, and inter-class sustainability challenges.",
        status: "Annual flagship",
      },
      {
        title: "Recycling Station Rollout",
        description: "The club is placing labeled collection points across dormitory and classroom areas.",
        status: "Implementation",
      },
      {
        title: "Community Tree Drive",
        description: "Members partner with local leaders to expand tree planting beyond the school grounds.",
        status: "Ongoing",
      },
    ],
    upcomingEvents: [
      {
        date: "2026-03-20",
        title: "Campus Cleanup Morning",
        description: "Students coordinate class-level cleanup assignments and recycling collection zones.",
      },
      {
        date: "2026-04-03",
        title: "Tree Planting Campaign",
        description: "Members extend greening efforts around the sports field perimeter and entrance road.",
      },
      {
        date: "2026-04-24",
        title: "Eco Awareness Week",
        description: "A week of posters, talks, and practical sustainability challenges led by club members.",
      },
    ],
    leaders: [
      { name: "Ariella Ingabire", role: "President", year: "Senior 6", focus: "Campaign planning and external outreach" },
      { name: "Brian Mugabo", role: "Operations Lead", year: "Senior 5", focus: "Cleanup logistics and recycling stations" },
      { name: "Hope Umulisa", role: "Education Lead", year: "Senior 4", focus: "Awareness sessions and eco-literacy" },
    ],
  },
  music: {
    slug: "music",
    name: "Music & Worship Club",
    shortLabel: "Music Club",
    icon: "music_note",
    heroImage:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1600&q=80",
    accentFrom: "#7c3aed",
    accentTo: "#a855f7",
    category: "Arts & Performance",
    summary:
      "A creative performance club for students developing vocal, instrumental, and ensemble leadership skills.",
    intro:
      "The Music & Worship Club creates space for students to grow in performance, rehearsal discipline, and musical collaboration. Members work on harmonies, instrumentation, arrangement, stage confidence, and service through school events.",
    advisor: "Mr. Patrick Nshimiyimana",
    membership: "39 active members",
    stats: [
      { value: "39", label: "Members" },
      { value: "2", label: "Weekly Rehearsals" },
      { value: "10", label: "Annual Performances" },
      { value: "5", label: "Instrument Sections" },
    ],
    focusAreas: ["Vocals", "Band Practice", "Arrangement", "Live Performance"],
    whoShouldJoin: [
      "Students interested in singing, instrumental practice, or stage performance",
      "Learners who want to build rehearsal discipline and musical teamwork",
      "Students looking to serve through assembly, chapel, and concert performances",
    ],
    memberJourney: [
      { step: "Audition", description: "Students join through a simple voice, rhythm, or instrument placement session." },
      { step: "Rehearse", description: "Members work in sections before full-ensemble practice and event preparation." },
      { step: "Perform", description: "Students serve in assemblies, concerts, and school celebrations throughout the year." },
    ],
    highlights: [
      {
        title: "Live Performance Calendar",
        metric: "10 events",
        description: "The club performs consistently across term programs, worship moments, and student showcases.",
      },
      {
        title: "Instrument Sections",
        metric: "5 active sections",
        description: "Students rehearse across vocals, keys, percussion, strings, and support instrumentation.",
      },
      {
        title: "Student Originals",
        metric: "6 compositions",
        description: "Members have started developing original student-led arrangements and songs.",
      },
    ],
    meetings: [
      { day: "Thursday", time: "4:15 PM - 5:45 PM", venue: "Music Room" },
      { day: "Saturday", time: "10:30 AM - 12:00 PM", venue: "School Chapel" },
    ],
    projects: [
      {
        title: "Term Concert Night",
        description: "The club prepares a polished student concert featuring choir, band, and solo performances.",
        status: "In rehearsal",
      },
      {
        title: "Worship Rotation",
        description: "Members serve during assemblies and major school gatherings with organized rehearsal planning.",
        status: "Active",
      },
      {
        title: "Student Songwriting Lab",
        description: "Small groups develop original compositions and arrangement practice for peer feedback.",
        status: "Pilot program",
      },
    ],
    upcomingEvents: [
      {
        date: "2026-03-27",
        title: "Choir Rehearsal Intensive",
        description: "Members focus on harmony balance, transitions, and stage confidence for the next school program.",
      },
      {
        date: "2026-04-12",
        title: "Term Concert Night",
        description: "The club presents a student-led evening of choir, band, and solo performances.",
      },
      {
        date: "2026-04-26",
        title: "Songwriting Workshop",
        description: "Students collaborate in small groups to refine melody, lyrics, and arrangement ideas.",
      },
    ],
    leaders: [
      { name: "Naomi Uwimana", role: "Music Director", year: "Senior 6", focus: "Choir rehearsals and performance direction" },
      { name: "Elie Habarurema", role: "Band Lead", year: "Senior 5", focus: "Instrumental arrangement and live sets" },
      { name: "Shema Mugwaneza", role: "Worship Coordinator", year: "Senior 4", focus: "Event rotation and stage readiness" },
    ],
  },
  "community-service": {
    slug: "community-service",
    name: "Community Service Club",
    shortLabel: "Service Club",
    icon: "volunteer_activism",
    heroImage:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
    accentFrom: "#b45309",
    accentTo: "#f59e0b",
    category: "Leadership & Outreach",
    summary:
      "A service-oriented club that connects student leadership with practical community support and compassion.",
    intro:
      "The Community Service Club organizes outreach visits, fundraising drives, donation sorting, and peer-led service planning. Members learn responsibility, empathy, and project ownership while building a habit of meaningful contribution.",
    advisor: "Mme. Claudine Ingabire",
    membership: "47 active members",
    stats: [
      { value: "47", label: "Members" },
      { value: "12", label: "Service Visits" },
      { value: "4", label: "Donation Drives" },
      { value: "1,200+", label: "Items Shared" },
    ],
    focusAreas: ["Outreach Visits", "Fundraising", "Logistics", "Peer Leadership"],
    whoShouldJoin: [
      "Students who want to serve others through practical action",
      "Learners interested in leadership, coordination, and outreach work",
      "Students who want to grow empathy and responsibility through service",
    ],
    memberJourney: [
      { step: "Register", description: "Students join orientation sessions on service standards, respect, and planning." },
      { step: "Organize", description: "Members sort donations, plan routes, and prepare outreach logistics in teams." },
      { step: "Serve", description: "Students participate in visits, delivery days, fundraising, and volunteer mobilization." },
    ],
    highlights: [
      {
        title: "Service Visits",
        metric: "12 visits",
        description: "Members have organized repeated outreach support for local partner communities and institutions.",
      },
      {
        title: "Donation Drives",
        metric: "4 campaigns",
        description: "Students coordinated school-wide collection systems for supplies, clothing, and learning materials.",
      },
      {
        title: "Shared Items",
        metric: "1,200+ items",
        description: "The club has distributed meaningful support packages through structured service events.",
      },
    ],
    meetings: [
      { day: "Tuesday", time: "4:15 PM - 5:15 PM", venue: "Community Hall" },
      { day: "Saturday", time: "7:30 AM - 9:30 AM", venue: "Outreach Coordination Room" },
    ],
    projects: [
      {
        title: "Weekend Outreach Visits",
        description: "Students visit local partners with planned support packages, reading activities, and mentorship.",
        status: "Monthly rotation",
      },
      {
        title: "Back-to-School Supplies Drive",
        description: "The club coordinates campus-wide collection and distribution for nearby families in need.",
        status: "Ongoing",
      },
      {
        title: "Student Volunteer Week",
        description: "Members lead a week of service projects that mobilizes the wider school community.",
        status: "In planning",
      },
    ],
    upcomingEvents: [
      {
        date: "2026-03-21",
        title: "Donation Sorting Day",
        description: "Students organize and package collected supplies for the next outreach visit.",
      },
      {
        date: "2026-04-11",
        title: "Weekend Outreach Visit",
        description: "Members travel with prepared support materials and peer-led activity plans.",
      },
      {
        date: "2026-04-25",
        title: "Volunteer Week Launch",
        description: "The club begins a campus-wide volunteer drive with student-led service projects.",
      },
    ],
    leaders: [
      { name: "Patrick Mugiraneza", role: "Chairperson", year: "Senior 6", focus: "Service planning and team assignments" },
      { name: "Angelique Uwera", role: "Outreach Lead", year: "Senior 5", focus: "Partner communication and visit prep" },
      { name: "Rachel Nyiransabimana", role: "Logistics Lead", year: "Senior 4", focus: "Donations, inventory, and delivery flow" },
    ],
  },
};

export const clubsList = Object.values(clubsDetails);
