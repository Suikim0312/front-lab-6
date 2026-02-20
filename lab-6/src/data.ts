export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Web Development",
    instructor: "A. Sakhniuk",
    description: "HTML, CSS, JavaScript, and React fundamentals.",
  },
  {
    id: 2,
    title: "Data Structures",
    instructor: "J. Boduch",
    description: "Arrays, linked lists, trees, graphs, and complexity basics.",
  },
  {
    id: 3,
    title: "Databases",
    instructor: "Dr. Kim",
    description: "Relational models, SQL queries, and normalization.",
  },
  {
    id: 4,
    title: "Mobile Development",
    instructor: "Prof. Lee",
    description: "React Native basics and mobile UI patterns.",
  },
];

export function getCourseById(id: number): Course | undefined {
  return courses.find((c) => c.id === id);
}
