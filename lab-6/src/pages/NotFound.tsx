import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1>404 — Page Not Found</h1>
      <p>
        Go back to <Link to="/">Home</Link>
      </p>
    </section>
  );
}
