import { ArrowLeft, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found-art">
        <span>4</span>
        <Compass size={70} />
        <span>4</span>
      </div>

      <span className="eyebrow">PAGE NOT FOUND</span>

      <h1>Oops! This page took a wrong turn.</h1>

      <p>
        The page you're looking for doesn't exist or may
        have been moved.
      </p>

      <button
        className="primary-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>
    </div>
  );
}