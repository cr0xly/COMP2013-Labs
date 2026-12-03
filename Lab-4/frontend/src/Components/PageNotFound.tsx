import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <div>
      <h2>Error: 404 - Page Not Found!</h2>
      <Link to="/">Go back to Home Page</Link>
    </div>
  );
}
