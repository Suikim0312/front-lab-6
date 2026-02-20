import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Welcome to Student Portal</h1>
      <p>Use the navigation links to explore the portal.</p>
      <p>
        Quick links: <Link to="/courses">Courses</Link> |{" "}
        <Link to="/about">About</Link>
      </p>
    </section>
  );
}
