import { useLoaderData, useParams } from "react-router-dom";
import type { Course } from "../data";

type LoaderData = {
  course: Course;
};

export default function CourseDetail() {
  const { id } = useParams();
  const { course } = useLoaderData() as LoaderData;

  return (
    <section>
      <h1>{course.title}</h1>
      <p>
        <strong>Instructor:</strong> {course.instructor}
      </p>
      <p>{course.description}</p>
      <p>
        <em>Route ID parameter: {id}</em>
      </p>
    </section>
  );
}
