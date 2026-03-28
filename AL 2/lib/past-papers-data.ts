// ==========================================
// PAST PAPERS DATA CONFIGURATION
// ==========================================
// To update PDF links, simply replace the URLs below.
// Each subject has entries for years 2016-2024.
// Each entry has:
//   - paperUrl: URL to the past paper PDF
//   - markingUrl: URL to the marking scheme PDF
// ==========================================

export type PaperEntry = {
  year: number
  paperUrl: string
  markingUrl: string
}

export type SubjectData = {
  id: string
  title: string
  shortTitle: string
  description: string
  icon: string
  papers: PaperEntry[]
}

// ==========================================
// ENGINEERING TECHNOLOGY PAPERS
// ==========================================
const engineeringTechnologyPapers: PaperEntry[] = [
  { year: 2024, paperUrl: "/papers/et/2024-paper.pdf", markingUrl: "/papers/et/2024-marking.pdf" },
  { year: 2023, paperUrl: "/papers/et/2023-paper.pdf", markingUrl: "/papers/et/2023-marking.pdf" },
  { year: 2022, paperUrl: "/papers/et/2022-paper.pdf", markingUrl: "/papers/et/2022-marking.pdf" },
  { year: 2021, paperUrl: "/papers/et/2021-paper.pdf", markingUrl: "/papers/et/2021-marking.pdf" },
  { year: 2020, paperUrl: "/papers/et/2020-paper.pdf", markingUrl: "/papers/et/2020-marking.pdf" },
  { year: 2019, paperUrl: "/papers/et/2019-paper.pdf", markingUrl: "/papers/et/2019-marking.pdf" },
  { year: 2018, paperUrl: "/papers/et/2018-paper.pdf", markingUrl: "/papers/et/2018-marking.pdf" },
  { year: 2017, paperUrl: "/papers/et/2017-paper.pdf", markingUrl: "/papers/et/2017-marking.pdf" },
  { year: 2016, paperUrl: "/papers/et/2016-paper.pdf", markingUrl: "/papers/et/2016-marking.pdf" },
]

// ==========================================
// SCIENCE FOR TECHNOLOGY PAPERS
// ==========================================
const scienceForTechnologyPapers: PaperEntry[] = [
  { year: 2024, paperUrl: "https://drive.google.com/file/d/1DSQ0-XTTgD-n3VQorV1DzVInC5dZV83M/view?usp=sharing", markingUrl: "/papers/sft/2024-marking.pdf" },
  { year: 2023, paperUrl: "https://drive.google.com/file/d/1Md1AR8P6Zlj8kkZ93t0Pv2MNrDQwvbmY/view?usp=sharing", markingUrl: "/papers/sft/2023-marking.pdf" },
  { year: 2022, paperUrl: "https://drive.google.com/file/d/1EwuaUzX1NmQxv56jzgX8waNGpT5SDAY8/view?usp=sharing", markingUrl: "/papers/sft/2022-marking.pdf" },
  { year: 2021, paperUrl: "https://drive.google.com/file/d/1pDDw0wnpbFFE_6-1Wj-gQZNU6XqIULVU/view?usp=drive_link", markingUrl: "/papers/sft/2021-marking.pdf" },
  { year: 2020, paperUrl: "https://drive.google.com/file/d/1Lu84P6FyYmlrshWzmRhGJnDqCOmdXxe0/view?usp=sharing", markingUrl: "/papers/sft/2020-marking.pdf" },
  { year: 2019, paperUrl: "https://drive.google.com/file/d/1iJeQ9o3aHFIyGkQK1pBjUq3VxwfXydyM/view?usp=sharing", markingUrl: "/papers/sft/2019-marking.pdf" },
  { year: 2018, paperUrl: "/papers/sft/2018-paper.pdf", markingUrl: "/papers/sft/2018-marking.pdf" },
  { year: 2017, paperUrl: "/papers/sft/2017-paper.pdf", markingUrl: "/papers/sft/2017-marking.pdf" },
  { year: 2016, paperUrl: "/papers/sft/2016-paper.pdf", markingUrl: "/papers/sft/2016-marking.pdf" },
]

// ==========================================
// ICT PAPERS
// ==========================================
const ictPapers: PaperEntry[] = [
  { year: 2024, paperUrl: "/papers/ict/2024-paper.pdf", markingUrl: "/papers/ict/2024-marking.pdf" },
  { year: 2023, paperUrl: "/papers/ict/2023-paper.pdf", markingUrl: "/papers/ict/2023-marking.pdf" },
  { year: 2022, paperUrl: "/papers/ict/2022-paper.pdf", markingUrl: "/papers/ict/2022-marking.pdf" },
  { year: 2021, paperUrl: "/papers/ict/2021-paper.pdf", markingUrl: "/papers/ict/2021-marking.pdf" },
  { year: 2020, paperUrl: "/papers/ict/2020-paper.pdf", markingUrl: "/papers/ict/2020-marking.pdf" },
  { year: 2019, paperUrl: "/papers/ict/2019-paper.pdf", markingUrl: "/papers/ict/2019-marking.pdf" },
  { year: 2018, paperUrl: "/papers/ict/2018-paper.pdf", markingUrl: "/papers/ict/2018-marking.pdf" },
  { year: 2017, paperUrl: "/papers/ict/2017-paper.pdf", markingUrl: "/papers/ict/2017-marking.pdf" },
  { year: 2016, paperUrl: "/papers/ict/2016-paper.pdf", markingUrl: "/papers/ict/2016-marking.pdf" },
]

// ==========================================
// SUBJECT CONFIGURATIONS
// ==========================================
export const subjects: SubjectData[] = [
  {
    id: "engineering-technology",
    title: "Engineering Technology",
    shortTitle: "ET",
    description: "Comprehensive past papers covering mechanical, electrical, and civil engineering fundamentals for A/L students.",
    icon: "cog",
    papers: engineeringTechnologyPapers,
  },
  {
    id: "science-for-technology",
    title: "Science for Technology",
    shortTitle: "SFT",
    description: "Past papers focused on applied physics, chemistry, and scientific principles essential for technology studies.",
    icon: "flask",
    papers: scienceForTechnologyPapers,
  },
  {
    id: "ict",
    title: "Information & Communication Technology",
    shortTitle: "ICT",
    description: "Past papers covering programming, databases, networking, and modern computing concepts.",
    icon: "laptop",
    papers: ictPapers,
  },
]

export function getSubjectById(id: string): SubjectData | undefined {
  return subjects.find(subject => subject.id === id)
}

export function getAllYears(): number[] {
  return [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016]
}
