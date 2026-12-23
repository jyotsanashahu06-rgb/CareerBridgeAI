import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { aptitudeQuestions } from "../Data/data";

export default function AptitudeResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const score = location.state?.score ?? 7;
  const total =
    location.state?.total ?? aptitudeQuestions.length;

  const percentage = Math.round((score / total) * 100);
  const wrong = total - score;

  return (
    <div className="result-page">
      <section className="result-card">
        <div className="result-confetti">
          ✦
        </div>

        <div className="result-trophy">
          <Trophy size={38} />
        </div>

        <span className="eyebrow">ASSESSMENT COMPLETE</span>

        <h1>Test Completed!</h1>

        <p>Great job, Jyotsana!</p>
        <span className="result-subtitle">
          Here are your results
        </span>

        <div className="result-summary">
          <div className="score-circle">
            <div>
              <strong>{percentage}%</strong>
              <span>Your Score</span>
            </div>
          </div>

          <div className="result-stats">
            <div>
              <CheckCircle2 />
              <span>Correct Answers</span>
              <strong>{score}</strong>
            </div>

            <div>
              <XCircle />
              <span>Wrong Answers</span>
              <strong>{wrong}</strong>
            </div>

            <div>
              <ClipboardCheck />
              <span>Total Questions</span>
              <strong>{total}</strong>
            </div>

            <div>
              <Trophy />
              <span>Time Taken</span>
              <strong>12m 34s</strong>
            </div>
          </div>
        </div>

        <div className="result-actions">
          <button
            className="secondary-button"
            onClick={() => navigate("/aptitude")}
          >
            <RotateCcw size={15} />
            Retake Test
          </button>

          <button
            className="primary-button"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={15} />
            Back to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}