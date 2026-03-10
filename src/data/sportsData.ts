export type SportKey = "football" | "volleyball" | "basketball";

type SportHighlight = {
  icon: string;
  title: string;
  description: string;
};

type SportSchedule = {
  day: string;
  time: string;
  venue: string;
};

type SportAchievement = {
  season: string;
  title: string;
  description: string;
};

type SportResult = {
  date: string;
  opponent: string;
  competition: string;
  venue: string;
  result: string;
  outcome: "Win" | "Loss" | "Draw";
};

type TeamMember = {
  name: string;
  role: string;
  unit: string;
  year: string;
  specialty: string;
  jersey: string;
  photo: string;
};

type StandingEntry = {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  scored: number;
  conceded: number;
  differential: number;
  points: number;
};

export type SportDetail = {
  slug: SportKey;
  name: string;
  shortLabel: string;
  icon: string;
  heroImage: string;
  standingsMode: "goals" | "sets" | "points";
  accentFrom: string;
  accentTo: string;
  summary: string;
  intro: string;
  seasonWindow: string;
  captain: string;
  coach: string;
  stats: { value: string; label: string }[];
  highlights: SportHighlight[];
  schedule: SportSchedule[];
  achievements: SportAchievement[];
  recentResults: SportResult[];
  teamMembers: TeamMember[];
  standings: StandingEntry[];
  values: string[];
};

export const sportsDetails: Record<SportKey, SportDetail> = {
  football: {
    slug: "football",
    name: "Football Program",
    shortLabel: "Football",
    icon: "sports_soccer",
    heroImage:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1600&q=80",
    standingsMode: "goals",
    accentFrom: "#166534",
    accentTo: "#15803d",
    summary:
      "Fast, disciplined, and team-first football development for students who want to compete with purpose.",
    intro:
      "Our football program combines tactical instruction, physical conditioning, and strong character formation. Students train to understand the game, communicate under pressure, and represent the school with discipline on and off the pitch.",
    seasonWindow: "February - November",
    captain: "Samuel Niyonzima",
    coach: "Coach Patrick Habineza",
    stats: [
      { value: "48", label: "Student Athletes" },
      { value: "4", label: "Weekly Sessions" },
      { value: "12", label: "Competitive Fixtures" },
      { value: "3", label: "Regional Titles" },
    ],
    highlights: [
      {
        icon: "strategy",
        title: "Tactical Training",
        description: "Students learn shape, pressing, transitions, and match intelligence through structured drills.",
      },
      {
        icon: "monitor_heart",
        title: "Conditioning",
        description: "Fitness blocks focus on stamina, speed, agility, and recovery to prepare players for full matches.",
      },
      {
        icon: "groups",
        title: "Leadership Culture",
        description: "Senior players mentor younger teammates and help set standards for discipline and accountability.",
      },
    ],
    schedule: [
      { day: "Monday", time: "4:30 PM - 6:00 PM", venue: "Main Football Pitch" },
      { day: "Wednesday", time: "4:30 PM - 6:15 PM", venue: "Main Football Pitch" },
      { day: "Friday", time: "4:00 PM - 5:30 PM", venue: "Strength and Recovery Zone" },
      { day: "Saturday", time: "8:00 AM - 10:30 AM", venue: "Match Simulation Field" },
    ],
    achievements: [
      {
        season: "2025",
        title: "Inter-School Cup Champions",
        description: "The team finished the season unbeaten and won the district final with a late second-half goal.",
      },
      {
        season: "2024",
        title: "Best Defensive Record",
        description: "The squad conceded the fewest goals in the regional secondary schools competition.",
      },
      {
        season: "2023",
        title: "Fair Play Award",
        description: "Recognized for discipline, respect for officials, and strong sportsmanship throughout the season.",
      },
    ],
    recentResults: [
      {
        date: "2026-02-28",
        opponent: "Kigali Christian School",
        competition: "District League",
        venue: "Home",
        result: "3 - 1",
        outcome: "Win",
      },
      {
        date: "2026-02-20",
        opponent: "Green Hills Academy",
        competition: "Friendly Match",
        venue: "Away",
        result: "2 - 2",
        outcome: "Draw",
      },
      {
        date: "2026-02-12",
        opponent: "ES Kanombe",
        competition: "Regional Qualifier",
        venue: "Neutral",
        result: "1 - 0",
        outcome: "Win",
      },
      {
        date: "2026-02-05",
        opponent: "Lycee de Kigali",
        competition: "District League",
        venue: "Away",
        result: "0 - 1",
        outcome: "Loss",
      },
    ],
    teamMembers: [
      { name: "Samuel Niyonzima", role: "Captain", unit: "Midfield Unit", year: "Senior 6", specialty: "Central Midfielder", jersey: "8", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
      { name: "Emmanuel Ishimwe", role: "Vice Captain", unit: "Defensive Unit", year: "Senior 5", specialty: "Center Back", jersey: "4", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Thierry Mugisha", role: "Starter", unit: "Attacking Unit", year: "Senior 4", specialty: "Striker", jersey: "9", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
      { name: "David Ntwari", role: "Starter", unit: "Goalkeeping Unit", year: "Senior 5", specialty: "Goalkeeper", jersey: "1", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80" },
      { name: "Yves Hakizimana", role: "Starter", unit: "Attacking Unit", year: "Senior 4", specialty: "Right Wing", jersey: "11", photo: "https://images.unsplash.com/photo-1506795660185-0f4be8b11c73?auto=format&fit=crop&w=600&q=80" },
      { name: "Blaise Uwimana", role: "Development Squad", unit: "Defensive Unit", year: "Senior 3", specialty: "Full Back", jersey: "2", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80" },
      { name: "Cedric Tuyishime", role: "Starter", unit: "Midfield Unit", year: "Senior 5", specialty: "Defensive Midfielder", jersey: "6", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
      { name: "Patrick Habyarimana", role: "Starter", unit: "Attacking Unit", year: "Senior 6", specialty: "Left Wing", jersey: "7", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Jean Claude Murenzi", role: "Starter", unit: "Defensive Unit", year: "Senior 4", specialty: "Left Back", jersey: "3", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
      { name: "Eric Nkurunziza", role: "Starter", unit: "Defensive Unit", year: "Senior 5", specialty: "Right Back", jersey: "5", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80" },
      { name: "Gilbert Habimana", role: "Rotation", unit: "Midfield Unit", year: "Senior 3", specialty: "Box-to-Box Midfielder", jersey: "10", photo: "https://images.unsplash.com/photo-1506795660185-0f4be8b11c73?auto=format&fit=crop&w=600&q=80" },
      { name: "Arsene Nsanzimana", role: "Rotation", unit: "Goalkeeping Unit", year: "Senior 4", specialty: "Goalkeeper", jersey: "12", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80" },
      { name: "Brian Mutabazi", role: "Rotation", unit: "Attacking Unit", year: "Senior 3", specialty: "Second Striker", jersey: "14", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
      { name: "Ally Rukundo", role: "Development Squad", unit: "Midfield Unit", year: "Senior 2", specialty: "Wide Midfielder", jersey: "15", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Kevin Manzi", role: "Development Squad", unit: "Defensive Unit", year: "Senior 2", specialty: "Center Back", jersey: "16", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
    ],
    standings: [
      { team: "WMHS", played: 6, won: 4, drawn: 1, lost: 1, scored: 11, conceded: 5, differential: 6, points: 13 },
      { team: "Kigali Christian School", played: 6, won: 4, drawn: 0, lost: 2, scored: 10, conceded: 6, differential: 4, points: 12 },
      { team: "Green Hills Academy", played: 6, won: 3, drawn: 2, lost: 1, scored: 8, conceded: 5, differential: 3, points: 11 },
      { team: "Lycee de Kigali", played: 6, won: 2, drawn: 2, lost: 2, scored: 7, conceded: 7, differential: 0, points: 8 },
    ],
    values: ["Discipline", "Communication", "Consistency", "Resilience"],
  },
  volleyball: {
    slug: "volleyball",
    name: "Volleyball Program",
    shortLabel: "Volleyball",
    icon: "sports_volleyball",
    heroImage:
      "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1600&q=80",
    standingsMode: "sets",
    accentFrom: "#1d4ed8",
    accentTo: "#2563eb",
    summary:
      "A high-energy volleyball program focused on coordination, trust, quick decision-making, and competitive confidence.",
    intro:
      "Our volleyball teams train with a strong emphasis on fundamentals, communication, and game rhythm. Players develop serving accuracy, defensive reading, court coverage, and the confidence to perform in high-pressure moments.",
    seasonWindow: "January - October",
    captain: "Aline Mukandayisenga",
    coach: "Coach Rebecca Uwimana",
    stats: [
      { value: "36", label: "Active Players" },
      { value: "5", label: "Court Sessions" },
      { value: "2", label: "Competitive Squads" },
      { value: "1", label: "Regional Finalists" },
    ],
    highlights: [
      {
        icon: "pan_tool_alt",
        title: "Technical Repetition",
        description: "Daily passing, setting, serving, and blocking drills build reliable match-ready fundamentals.",
      },
      {
        icon: "bolt",
        title: "Fast Transitions",
        description: "Players train to move quickly between defense and attack while maintaining court spacing.",
      },
      {
        icon: "diversity_3",
        title: "Team Chemistry",
        description: "The program emphasizes trust, voice, and timing so every rotation works as one unit.",
      },
    ],
    schedule: [
      { day: "Tuesday", time: "4:30 PM - 6:00 PM", venue: "Indoor Gym Court A" },
      { day: "Thursday", time: "4:30 PM - 6:00 PM", venue: "Indoor Gym Court A" },
      { day: "Friday", time: "6:00 AM - 7:00 AM", venue: "Conditioning Hall" },
      { day: "Saturday", time: "9:00 AM - 11:00 AM", venue: "Competition Court" },
    ],
    achievements: [
      {
        season: "2025",
        title: "Regional Finals Appearance",
        description: "The team reached the finals after a five-set semifinal comeback built on disciplined serving.",
      },
      {
        season: "2024",
        title: "Best Serving Unit",
        description: "Coaches across the district recognized the squad for consistent pressure from the service line.",
      },
      {
        season: "2023",
        title: "Emerging Girls Team Award",
        description: "A young roster exceeded expectations and established the school as a rising volleyball program.",
      },
    ],
    recentResults: [
      {
        date: "2026-03-01",
        opponent: "St. Ignatius School",
        competition: "Regional League",
        venue: "Home",
        result: "3 sets - 1",
        outcome: "Win",
      },
      {
        date: "2026-02-22",
        opponent: "King David Academy",
        competition: "Invitational",
        venue: "Away",
        result: "2 sets - 3",
        outcome: "Loss",
      },
      {
        date: "2026-02-16",
        opponent: "GS Remera",
        competition: "Regional League",
        venue: "Home",
        result: "3 sets - 0",
        outcome: "Win",
      },
      {
        date: "2026-02-08",
        opponent: "Riviera High",
        competition: "Friendly Match",
        venue: "Away",
        result: "3 sets - 2",
        outcome: "Win",
      },
    ],
    teamMembers: [
      { name: "Aline Mukandayisenga", role: "Captain", unit: "Playmaking Unit", year: "Senior 6", specialty: "Setter", jersey: "7", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80" },
      { name: "Deborah Uwera", role: "Vice Captain", unit: "Attack Unit", year: "Senior 5", specialty: "Outside Hitter", jersey: "10", photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80" },
      { name: "Grace Ingabire", role: "Starter", unit: "Net Defense Unit", year: "Senior 4", specialty: "Middle Blocker", jersey: "5", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
      { name: "Joan Mutesi", role: "Starter", unit: "Backcourt Unit", year: "Senior 5", specialty: "Libero", jersey: "2", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80" },
      { name: "Sandrine Umutoni", role: "Starter", unit: "Attack Unit", year: "Senior 4", specialty: "Opposite Hitter", jersey: "12", photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80" },
      { name: "Claudine Nyirahabimana", role: "Development Squad", unit: "Service Unit", year: "Senior 3", specialty: "Server Specialist", jersey: "14", photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80" },
      { name: "Ange Uwamahoro", role: "Starter", unit: "Attack Unit", year: "Senior 6", specialty: "Outside Hitter", jersey: "4", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80" },
      { name: "Belise Umuhoza", role: "Starter", unit: "Net Defense Unit", year: "Senior 5", specialty: "Middle Blocker", jersey: "6", photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80" },
      { name: "Cynthia Musabyimana", role: "Rotation", unit: "Backcourt Unit", year: "Senior 4", specialty: "Defensive Specialist", jersey: "8", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
      { name: "Diane Uwase", role: "Rotation", unit: "Playmaking Unit", year: "Senior 3", specialty: "Setter", jersey: "9", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80" },
      { name: "Esther Mukarukundo", role: "Rotation", unit: "Attack Unit", year: "Senior 5", specialty: "Opposite Hitter", jersey: "11", photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80" },
      { name: "Fabiola Nibagwire", role: "Rotation", unit: "Service Unit", year: "Senior 3", specialty: "Serving Specialist", jersey: "13", photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80" },
      { name: "Gloria Nyiraneza", role: "Development Squad", unit: "Backcourt Unit", year: "Senior 2", specialty: "Libero", jersey: "15", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80" },
      { name: "Honorine Uwingabire", role: "Development Squad", unit: "Net Defense Unit", year: "Senior 2", specialty: "Middle Blocker", jersey: "16", photo: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80" },
      { name: "Isabelle Mukamana", role: "Development Squad", unit: "Attack Unit", year: "Senior 2", specialty: "Outside Hitter", jersey: "17", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
    ],
    standings: [
      { team: "WMHS", played: 5, won: 4, drawn: 0, lost: 1, scored: 13, conceded: 6, differential: 7, points: 12 },
      { team: "St. Ignatius School", played: 5, won: 3, drawn: 0, lost: 2, scored: 11, conceded: 8, differential: 3, points: 9 },
      { team: "GS Remera", played: 5, won: 3, drawn: 0, lost: 2, scored: 10, conceded: 9, differential: 1, points: 9 },
      { team: "King David Academy", played: 5, won: 2, drawn: 0, lost: 3, scored: 8, conceded: 11, differential: -3, points: 6 },
    ],
    values: ["Trust", "Precision", "Movement", "Composure"],
  },
  basketball: {
    slug: "basketball",
    name: "Basketball Program",
    shortLabel: "Basketball",
    icon: "sports_basketball",
    heroImage:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=80",
    standingsMode: "points",
    accentFrom: "#b45309",
    accentTo: "#f59e0b",
    summary:
      "An ambitious basketball program built on pace, intelligent movement, and disciplined execution on both ends of the floor.",
    intro:
      "Basketball at WMHS develops student-athletes through structured skill work, game film conversations, and competitive team training. Players improve ball handling, shooting selection, defensive communication, and decision-making in transition.",
    seasonWindow: "February - December",
    captain: "Kevin Iradukunda",
    coach: "Coach Daniel Muryango",
    stats: [
      { value: "32", label: "Rostered Players" },
      { value: "4", label: "Training Days" },
      { value: "18", label: "Games This Cycle" },
      { value: "2", label: "MVP Awards" },
    ],
    highlights: [
      {
        icon: "sports",
        title: "Skill Development",
        description: "Training covers footwork, finishing, shooting mechanics, and game-speed ball handling.",
      },
      {
        icon: "sync_alt",
        title: "Transition Play",
        description: "Players practice quick outlets, floor balance, and smart spacing to attack with pace.",
      },
      {
        icon: "shield",
        title: "Defensive Identity",
        description: "The team builds pride around communication, rotations, rebounding, and disciplined closeouts.",
      },
    ],
    schedule: [
      { day: "Monday", time: "6:00 AM - 7:00 AM", venue: "Indoor Gym Court B" },
      { day: "Tuesday", time: "4:30 PM - 6:15 PM", venue: "Indoor Gym Court B" },
      { day: "Thursday", time: "4:30 PM - 6:15 PM", venue: "Indoor Gym Court B" },
      { day: "Saturday", time: "7:30 AM - 9:30 AM", venue: "Game Court and Film Room" },
    ],
    achievements: [
      {
        season: "2025",
        title: "City Schools Semifinalists",
        description: "The team advanced to the semifinals after a strong regular season and two playoff wins.",
      },
      {
        season: "2024",
        title: "Top Offensive Team",
        description: "WMHS finished the campaign with the highest scoring average in the school league.",
      },
      {
        season: "2023",
        title: "Breakthrough Season",
        description: "A young core posted the program's best win total in five years and built momentum for growth.",
      },
    ],
    recentResults: [
      {
        date: "2026-02-27",
        opponent: "College Saint Andre",
        competition: "City League",
        venue: "Home",
        result: "68 - 59",
        outcome: "Win",
      },
      {
        date: "2026-02-18",
        opponent: "SOS Technical School",
        competition: "City League",
        venue: "Away",
        result: "54 - 61",
        outcome: "Loss",
      },
      {
        date: "2026-02-10",
        opponent: "Hope Academy",
        competition: "Friendly Match",
        venue: "Home",
        result: "72 - 64",
        outcome: "Win",
      },
      {
        date: "2026-02-03",
        opponent: "Kicukiro Secondary",
        competition: "Preseason Classic",
        venue: "Neutral",
        result: "63 - 67",
        outcome: "Loss",
      },
    ],
    teamMembers: [
      { name: "Kevin Iradukunda", role: "Captain", unit: "Backcourt Unit", year: "Senior 6", specialty: "Point Guard", jersey: "3", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80" },
      { name: "Cedric Nshuti", role: "Vice Captain", unit: "Backcourt Unit", year: "Senior 5", specialty: "Shooting Guard", jersey: "11", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Moise Habimana", role: "Starter", unit: "Wing Unit", year: "Senior 4", specialty: "Small Forward", jersey: "9", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
      { name: "Pacifique Tuyisenge", role: "Starter", unit: "Frontcourt Unit", year: "Senior 5", specialty: "Power Forward", jersey: "15", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
      { name: "Allan Nizeyimana", role: "Starter", unit: "Frontcourt Unit", year: "Senior 4", specialty: "Center", jersey: "13", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80" },
      { name: "Brian Mucyo", role: "Development Squad", unit: "Defensive Unit", year: "Senior 3", specialty: "Defensive Guard", jersey: "6", photo: "https://images.unsplash.com/photo-1506795660185-0f4be8b11c73?auto=format&fit=crop&w=600&q=80" },
      { name: "Claude Ntirenganya", role: "Starter", unit: "Backcourt Unit", year: "Senior 6", specialty: "Combo Guard", jersey: "5", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80" },
      { name: "Didier Nkundabagenzi", role: "Starter", unit: "Wing Unit", year: "Senior 5", specialty: "Wing Shooter", jersey: "7", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Eric Munyaneza", role: "Rotation", unit: "Frontcourt Unit", year: "Senior 4", specialty: "Stretch Forward", jersey: "10", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
      { name: "Fabrice Ruzindana", role: "Rotation", unit: "Defensive Unit", year: "Senior 3", specialty: "Perimeter Defender", jersey: "12", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
      { name: "Jean Bosco Karemera", role: "Rotation", unit: "Backcourt Unit", year: "Senior 5", specialty: "Floor General", jersey: "14", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80" },
      { name: "Lionel Habib", role: "Rotation", unit: "Wing Unit", year: "Senior 4", specialty: "Slasher", jersey: "16", photo: "https://images.unsplash.com/photo-1506795660185-0f4be8b11c73?auto=format&fit=crop&w=600&q=80" },
      { name: "Martin Murekatete", role: "Development Squad", unit: "Frontcourt Unit", year: "Senior 3", specialty: "Rebounder", jersey: "18", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80" },
      { name: "Nathan Rwigema", role: "Development Squad", unit: "Defensive Unit", year: "Senior 2", specialty: "Defensive Wing", jersey: "19", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Olivier Mahoro", role: "Development Squad", unit: "Backcourt Unit", year: "Senior 2", specialty: "Young Point Guard", jersey: "20", photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80" },
    ],
    standings: [
      { team: "WMHS", played: 6, won: 4, drawn: 0, lost: 2, scored: 402, conceded: 378, differential: 24, points: 10 },
      { team: "College Saint Andre", played: 6, won: 4, drawn: 0, lost: 2, scored: 395, conceded: 381, differential: 14, points: 10 },
      { team: "Hope Academy", played: 6, won: 3, drawn: 0, lost: 3, scored: 384, conceded: 387, differential: -3, points: 9 },
      { team: "SOS Technical School", played: 6, won: 2, drawn: 0, lost: 4, scored: 368, conceded: 403, differential: -35, points: 8 },
    ],
    values: ["Awareness", "Pace", "Effort", "Accountability"],
  },
};

export const sportsList = Object.values(sportsDetails);
