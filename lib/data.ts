export interface Course {
  id: number
  name: string
  description: string
  duration: string
  students: number
  level: string
}

export interface Group {
  id: number
  courseId: number
  name: string
  startDate: string
  endDate: string
  students: number
  teacher: string
}

export interface ExamResult {
  subject: string
  score: number
  maxScore: number
}

export interface Student {
  id: string
  name: string
  phone: string
  groupId: number
  email: string
  enrollDate: string
  currentMonth: number
  examResults: {
    [key: string]: ExamResult[]
  }
  hasCertificate: boolean
}

export interface CourseCurriculum {
  months: {
    month: number
    topics: string[]
  }[]
}

export const courseCurriculum: { [key: number]: CourseCurriculum } = {
  1: {
    months: [
      {
        month: 1,
        topics: ["HTML asoslari", "CSS asoslari", "Responsive dizayn", "Flexbox va Grid", "Git va GitHub"],
      },
      {
        month: 2,
        topics: [
          "JavaScript asoslari",
          "DOM manipulyatsiya",
          "Events va Event Listeners",
          "ES6+ xususiyatlari",
          "Async JavaScript",
        ],
      },
      {
        month: 3,
        topics: [
          "React asoslari",
          "Components va Props",
          "State va Lifecycle",
          "Hooks (useState, useEffect)",
          "React Router",
        ],
      },
      {
        month: 4,
        topics: ["React ilg'or mavzular", "Context API", "Redux", "API bilan ishlash", "Yakuniy loyiha"],
      },
    ],
  },
  2: {
    months: [
      {
        month: 1,
        topics: [
          "Node.js asoslari",
          "NPM va package management",
          "Express.js framework",
          "Routing va Middleware",
          "RESTful API dizayni",
        ],
      },
      {
        month: 2,
        topics: ["MongoDB asoslari", "Mongoose ORM", "CRUD operatsiyalari", "Database dizayni", "Data validation"],
      },
      {
        month: 3,
        topics: [
          "Authentication va Authorization",
          "JWT tokens",
          "Password hashing",
          "Session management",
          "Security best practices",
        ],
      },
      {
        month: 4,
        topics: ["File upload", "Email integration", "Payment gateway", "Deployment", "Yakuniy loyiha"],
      },
    ],
  },
}

export const courses: Course[] = [
  {
    id: 1,
    name: "Frontend Development",
    description: "HTML, CSS, JavaScript, React, Vue.js",
    duration: "6 oy",
    students: 85,
    level: "Boshlang'ich",
  },
  {
    id: 2,
    name: "Backend Development",
    description: "Node.js, Express, MongoDB, PostgreSQL",
    duration: "6 oy",
    students: 72,
    level: "O'rta",
  },
  {
    id: 3,
    name: "Full Stack Development",
    description: "Frontend + Backend + DevOps",
    duration: "9 oy",
    students: 95,
    level: "Ilg'or",
  },
  {
    id: 4,
    name: "Mobile Development",
    description: "React Native, Flutter, iOS, Android",
    duration: "6 oy",
    students: 58,
    level: "O'rta",
  },
  {
    id: 5,
    name: "Python Programming",
    description: "Python, Django, Flask, Data Science",
    duration: "5 oy",
    students: 68,
    level: "Boshlang'ich",
  },
  {
    id: 6,
    name: "Data Science & AI",
    description: "Machine Learning, Deep Learning, AI",
    duration: "8 oy",
    students: 45,
    level: "Ilg'or",
  },
  {
    id: 7,
    name: "DevOps Engineering",
    description: "Docker, Kubernetes, CI/CD, AWS",
    duration: "6 oy",
    students: 38,
    level: "Ilg'or",
  },
  {
    id: 8,
    name: "UI/UX Design",
    description: "Figma, Adobe XD, User Research",
    duration: "4 oy",
    students: 52,
    level: "Boshlang'ich",
  },
  {
    id: 9,
    name: "Cyber Security",
    description: "Network Security, Ethical Hacking",
    duration: "7 oy",
    students: 35,
    level: "Ilg'or",
  },
  {
    id: 10,
    name: "Game Development",
    description: "Unity, Unreal Engine, C#",
    duration: "8 oy",
    students: 42,
    level: "O'rta",
  },
  {
    id: 11,
    name: "Blockchain Development",
    description: "Solidity, Smart Contracts, Web3",
    duration: "6 oy",
    students: 28,
    level: "Ilg'or",
  },
  {
    id: 12,
    name: "QA Testing",
    description: "Manual & Automation Testing",
    duration: "4 oy",
    students: 48,
    level: "Boshlang'ich",
  },
]

export const groups: Group[] = [
  {
    id: 1,
    courseId: 1,
    name: "Frontend-01",
    startDate: "2024-01-15",
    endDate: "2024-07-15",
    students: 18,
    teacher: "Aliyev Javohir",
  },
  {
    id: 2,
    courseId: 1,
    name: "Frontend-02",
    startDate: "2024-02-01",
    endDate: "2024-08-01",
    students: 20,
    teacher: "Karimova Nodira",
  },
  {
    id: 3,
    courseId: 1,
    name: "Frontend-03",
    startDate: "2024-03-10",
    endDate: "2024-09-10",
    students: 22,
    teacher: "Aliyev Javohir",
  },
  {
    id: 4,
    courseId: 1,
    name: "Frontend-04",
    startDate: "2024-04-05",
    endDate: "2024-10-05",
    students: 25,
    teacher: "Rahimov Aziz",
  },
  {
    id: 5,
    courseId: 2,
    name: "Backend-01",
    startDate: "2024-01-20",
    endDate: "2024-07-20",
    students: 20,
    teacher: "Tursunov Bekzod",
  },
  {
    id: 6,
    courseId: 2,
    name: "Backend-02",
    startDate: "2024-02-15",
    endDate: "2024-08-15",
    students: 18,
    teacher: "Mahmudov Sardor",
  },
  {
    id: 7,
    courseId: 2,
    name: "Backend-03",
    startDate: "2024-03-20",
    endDate: "2024-09-20",
    students: 17,
    teacher: "Tursunov Bekzod",
  },
  {
    id: 8,
    courseId: 2,
    name: "Backend-04",
    startDate: "2024-04-10",
    endDate: "2024-10-10",
    students: 17,
    teacher: "Yusupov Otabek",
  },
  {
    id: 9,
    courseId: 3,
    name: "FullStack-01",
    startDate: "2024-01-10",
    endDate: "2024-10-10",
    students: 25,
    teacher: "Abdullayev Jamshid",
  },
  {
    id: 10,
    courseId: 3,
    name: "FullStack-02",
    startDate: "2024-02-20",
    endDate: "2024-11-20",
    students: 28,
    teacher: "Ismoilov Dilshod",
  },
  {
    id: 11,
    courseId: 3,
    name: "FullStack-03",
    startDate: "2024-03-15",
    endDate: "2024-12-15",
    students: 22,
    teacher: "Abdullayev Jamshid",
  },
  {
    id: 12,
    courseId: 3,
    name: "FullStack-04",
    startDate: "2024-04-25",
    endDate: "2025-01-25",
    students: 20,
    teacher: "Nazarov Sherzod",
  },
  {
    id: 13,
    courseId: 4,
    name: "Mobile-01",
    startDate: "2024-01-25",
    endDate: "2024-07-25",
    students: 15,
    teacher: "Ergashev Bobur",
  },
  {
    id: 14,
    courseId: 4,
    name: "Mobile-02",
    startDate: "2024-03-01",
    endDate: "2024-09-01",
    students: 18,
    teacher: "Saidov Jasur",
  },
  {
    id: 15,
    courseId: 4,
    name: "Mobile-03",
    startDate: "2024-04-15",
    endDate: "2024-10-15",
    students: 13,
    teacher: "Ergashev Bobur",
  },
  {
    id: 16,
    courseId: 4,
    name: "Mobile-04",
    startDate: "2024-05-10",
    endDate: "2024-11-10",
    students: 12,
    teacher: "Karimov Farrux",
  },
  {
    id: 17,
    courseId: 5,
    name: "Python-01",
    startDate: "2024-01-18",
    endDate: "2024-06-18",
    students: 20,
    teacher: "Sharipov Anvar",
  },
  {
    id: 18,
    courseId: 5,
    name: "Python-02",
    startDate: "2024-02-22",
    endDate: "2024-07-22",
    students: 22,
    teacher: "Umarov Rustam",
  },
  {
    id: 19,
    courseId: 5,
    name: "Python-03",
    startDate: "2024-03-28",
    endDate: "2024-08-28",
    students: 14,
    teacher: "Sharipov Anvar",
  },
  {
    id: 20,
    courseId: 5,
    name: "Python-04",
    startDate: "2024-05-05",
    endDate: "2024-10-05",
    students: 12,
    teacher: "Qodirov Timur",
  },
  {
    id: 21,
    courseId: 6,
    name: "DataScience-01",
    startDate: "2024-02-01",
    endDate: "2024-10-01",
    students: 15,
    teacher: "Normatov Eldor",
  },
  {
    id: 22,
    courseId: 6,
    name: "DataScience-02",
    startDate: "2024-03-15",
    endDate: "2024-11-15",
    students: 18,
    teacher: "Hakimov Sardor",
  },
  {
    id: 23,
    courseId: 6,
    name: "DataScience-03",
    startDate: "2024-05-01",
    endDate: "2025-01-01",
    students: 12,
    teacher: "Normatov Eldor",
  },
  {
    id: 24,
    courseId: 7,
    name: "DevOps-01",
    startDate: "2024-02-10",
    endDate: "2024-08-10",
    students: 12,
    teacher: "Azimov Jahongir",
  },
  {
    id: 25,
    courseId: 7,
    name: "DevOps-02",
    startDate: "2024-04-05",
    endDate: "2024-10-05",
    students: 14,
    teacher: "Rashidov Umid",
  },
  {
    id: 26,
    courseId: 7,
    name: "DevOps-03",
    startDate: "2024-05-20",
    endDate: "2024-11-20",
    students: 12,
    teacher: "Azimov Jahongir",
  },
  {
    id: 27,
    courseId: 8,
    name: "UIUX-01",
    startDate: "2024-01-22",
    endDate: "2024-05-22",
    students: 18,
    teacher: "Nurmatova Dilnoza",
  },
  {
    id: 28,
    courseId: 8,
    name: "UIUX-02",
    startDate: "2024-03-05",
    endDate: "2024-07-05",
    students: 17,
    teacher: "Yuldasheva Madina",
  },
  {
    id: 29,
    courseId: 8,
    name: "UIUX-03",
    startDate: "2024-04-20",
    endDate: "2024-08-20",
    students: 17,
    teacher: "Nurmatova Dilnoza",
  },
  {
    id: 30,
    courseId: 9,
    name: "CyberSec-01",
    startDate: "2024-02-15",
    endDate: "2024-09-15",
    students: 12,
    teacher: "Xolmatov Davron",
  },
  {
    id: 31,
    courseId: 9,
    name: "CyberSec-02",
    startDate: "2024-04-10",
    endDate: "2024-11-10",
    students: 13,
    teacher: "Solijonov Akmal",
  },
  {
    id: 32,
    courseId: 9,
    name: "CyberSec-03",
    startDate: "2024-05-25",
    endDate: "2024-12-25",
    students: 10,
    teacher: "Xolmatov Davron",
  },
  {
    id: 33,
    courseId: 10,
    name: "GameDev-01",
    startDate: "2024-02-20",
    endDate: "2024-10-20",
    students: 14,
    teacher: "Mirzayev Shohrux",
  },
  {
    id: 34,
    courseId: 10,
    name: "GameDev-02",
    startDate: "2024-04-15",
    endDate: "2024-12-15",
    students: 15,
    teacher: "Olimov Jasurbek",
  },
  {
    id: 35,
    courseId: 10,
    name: "GameDev-03",
    startDate: "2024-05-30",
    endDate: "2025-01-30",
    students: 13,
    teacher: "Mirzayev Shohrux",
  },
  {
    id: 36,
    courseId: 11,
    name: "Blockchain-01",
    startDate: "2024-03-01",
    endDate: "2024-09-01",
    students: 10,
    teacher: "Toshmatov Eldor",
  },
  {
    id: 37,
    courseId: 11,
    name: "Blockchain-02",
    startDate: "2024-05-10",
    endDate: "2024-11-10",
    students: 9,
    teacher: "Rahmonov Aziz",
  },
  {
    id: 38,
    courseId: 11,
    name: "Blockchain-03",
    startDate: "2024-06-15",
    endDate: "2024-12-15",
    students: 9,
    teacher: "Toshmatov Eldor",
  },
  {
    id: 39,
    courseId: 12,
    name: "QA-01",
    startDate: "2024-01-30",
    endDate: "2024-05-30",
    students: 16,
    teacher: "Saidova Malika",
  },
  {
    id: 40,
    courseId: 12,
    name: "QA-02",
    startDate: "2024-03-12",
    endDate: "2024-07-12",
    students: 16,
    teacher: "Karimova Feruza",
  },
  {
    id: 41,
    courseId: 12,
    name: "QA-03",
    startDate: "2024-05-08",
    endDate: "2024-09-08",
    students: 16,
    teacher: "Saidova Malika",
  },
]

export const students: Student[] = [
  {
    id: "JL001",
    name: "Aliyev Sardor",
    phone: "+998901234567",
    groupId: 1,
    email: "sardor.aliyev@example.com",
    enrollDate: "2024-01-15",
    currentMonth: 4,
    examResults: {
      "2024-01": [
        { subject: "HTML/CSS", score: 95, maxScore: 100 },
        { subject: "JavaScript Basics", score: 88, maxScore: 100 },
      ],
      "2024-02": [
        { subject: "JavaScript Advanced", score: 92, maxScore: 100 },
        { subject: "React Basics", score: 85, maxScore: 100 },
      ],
      "2024-03": [
        { subject: "React Advanced", score: 90, maxScore: 100 },
        { subject: "Final Project", score: 94, maxScore: 100 },
      ],
    },
    hasCertificate: true,
  },
  {
    id: "JL002",
    name: "Karimova Dilnoza",
    phone: "+998901234568",
    groupId: 1,
    email: "dilnoza.karimova@example.com",
    enrollDate: "2024-01-15",
    currentMonth: 4,
    examResults: {
      "2024-01": [
        { subject: "HTML/CSS", score: 98, maxScore: 100 },
        { subject: "JavaScript Basics", score: 92, maxScore: 100 },
      ],
      "2024-02": [
        { subject: "JavaScript Advanced", score: 95, maxScore: 100 },
        { subject: "React Basics", score: 90, maxScore: 100 },
      ],
      "2024-03": [
        { subject: "React Advanced", score: 96, maxScore: 100 },
        { subject: "Final Project", score: 98, maxScore: 100 },
      ],
    },
    hasCertificate: true,
  },
  {
    id: "JL003",
    name: "Rahimov Jasur",
    phone: "+998901234569",
    groupId: 1,
    email: "jasur.rahimov@example.com",
    enrollDate: "2024-01-15",
    currentMonth: 2,
    examResults: {
      "2024-01": [
        { subject: "HTML/CSS", score: 85, maxScore: 100 },
        { subject: "JavaScript Basics", score: 78, maxScore: 100 },
      ],
    },
    hasCertificate: false,
  },
]

export function getCourseById(id: number): Course | undefined {
  return courses.find((course) => course.id === id)
}

export function getGroupsByCourseId(courseId: number): Group[] {
  return groups.filter((group) => group.courseId === courseId)
}

export function getGroupById(id: number): Group | undefined {
  return groups.find((group) => group.id === id)
}

export function getStudentsByGroupId(groupId: number): Student[] {
  return students.filter((student) => student.groupId === groupId)
}

export function getStudentById(id: string): Student | undefined {
  return students.find((student) => student.id === id)
}
