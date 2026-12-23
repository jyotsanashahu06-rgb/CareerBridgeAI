import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Flag,
  Trophy,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { aptitudeQuestions } from "../Data/data";

export default function Aptitude() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(18 * 60 + 45);

  const question = aptitudeQuestions[currentQuestion];

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  }, [secondsLeft]);

  const selectAnswer = (index) => {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: index,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < aptitudeQuestions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const submitTest = () => {
    const score = aptitudeQuestions.reduce(
      (total, item) =>
        total + (answers[item.id] === item.answer ? 1 : 0),
      0
    );

    navigate("/aptitude/result", {
      state: {
        score,
        total: aptitudeQuestions.length,
        answers,
      },
    });
  };

  return (
    <div>
      <div className="test-header">
        <div>
          <span className="eyebrow">SKILL ASSESSMENT</span>

          <h1>
            <Trophy size={22} />
            Aptitude Test - Quantitative
          </h1>
        </div>

        <div className="test-timer">
          <Clock3 size={17} />
          {formattedTime}
        </div>
      </div>

      <div className="test-layout">
        <section className="test-question-card">
          <div className="question-top">
            <span>
              Question {currentQuestion + 1} of{" "}
              {aptitudeQuestions.length}
            </span>

            <button className="mark-button">
              <Flag size={15} />
              Mark
            </button>
          </div>

          <div className="question-body">
            <h2>{question.question}</h2>

            <div className="options">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  className={`option ${
                    answers[question.id] === index
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => selectAnswer(index)}
                >
                  <span className="radio">
                    {answers[question.id] === index && (
                      <span></span>
                    )}
                  </span>

                  <span>{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="question-footer">
            <button
              className="secondary-button"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft size={15} />
              Previous
            </button>

            {currentQuestion === aptitudeQuestions.length - 1 ? (
              <button
                className="primary-button"
                onClick={submitTest}
              >
                Submit Test
                <Trophy size={15} />
              </button>
            ) : (
              <button
                className="primary-button"
                onClick={nextQuestion}
              >
                Next
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </section>

        <aside className="question-palette">
          <h3>Question Palette</h3>

          <div className="palette-grid">
            {aptitudeQuestions.map((item, index) => (
              <button
                key={item.id}
                className={`
                  palette-number
                  ${currentQuestion === index ? "current" : ""}
                  ${
                    answers[item.id] !== undefined
                      ? "answered"
                      : ""
                  }
                `}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="palette-legend">
            <span>
              <i className="answered-dot"></i>
              Answered
            </span>

            <span>
              <i className="unanswered-dot"></i>
              Not Answered
            </span>
          </div>

          <div className="test-progress">
            <span>Progress</span>

            <strong>
              {Object.keys(answers).length}/
              {aptitudeQuestions.length}
            </strong>

            <div className="progress-track">
              <div
                className="progress-fill purple"
                style={{
                  width: `${
                    (Object.keys(answers).length /
                      aptitudeQuestions.length) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}