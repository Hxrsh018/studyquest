
"use client";

import { useEffect, useState } from "react";
import { questions } from "../lib/questions";
import {
  defaultProgress,
  loadProgress,
  saveMemoryResult,
  saveQuizResult,
  type StudyProgress,
} from "../lib/progress";

type GameMode = "home" | "quiz" | "memory";

type MemoryCard = {
  id: number;
  symbol: string;
  matched: boolean;
};

const memorySymbols = ["🌍", "🚀", "📚", "🧪", "🎯", "🧠"];

function shuffleCards(): MemoryCard[] {
  const cards = [...memorySymbols, ...memorySymbols]
    .map((symbol, index) => ({
      id: index,
      symbol,
      matched: false,
    }));

  return cards.sort(() => Math.random() - 0.5);
}

export default function Home() {
  const [mode, setMode] = useState<GameMode>("home");
  const [grade, setGrade] = useState("6-8");
  const [subject, setSubject] = useState("All");
  const [progress, setProgress] =
    useState<StudyProgress>(defaultProgress);

  const [quizQuestions, setQuizQuestions] = useState(questions);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [quizFinished, setQuizFinished] = useState(false);

  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [memoryFinished, setMemoryFinished] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const filteredQuestions = questions.filter(
    (question) =>
      question.grade === grade &&
      (subject === "All" || question.subject === subject)
  );

  const currentQuestion = quizQuestions[questionIndex];

  useEffect(() => {
    if (
      mode !== "quiz" ||
      quizFinished ||
      selectedAnswer !== "" ||
      timeLeft <= 0
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((time) => Math.max(0, time - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [mode, quizFinished, selectedAnswer, timeLeft]);

  useEffect(() => {
    if (
      mode === "quiz" &&
      !quizFinished &&
      timeLeft === 0 &&
      selectedAnswer === ""
    ) {
      setSelectedAnswer("__TIME_UP__");
    }
  }, [mode, quizFinished, timeLeft, selectedAnswer]);

  useEffect(() => {
    if (
      mode === "memory" &&
      memoryCards.length > 0 &&
      memoryCards.every((card) => card.matched) &&
      !memoryFinished
    ) {
      setMemoryFinished(true);
      setProgress(saveMemoryResult());
    }
  }, [mode, memoryCards, memoryFinished]);

  function startQuiz() {
    const selected = [...filteredQuestions].sort(
      () => Math.random() - 0.5
    );

    if (selected.length === 0) return;

    setQuizQuestions(selected);
    setQuestionIndex(0);
    setScore(0);
    setTimeLeft(20);
    setSelectedAnswer("");
    setQuizFinished(false);
    setMode("quiz");
  }

  function chooseAnswer(answer: string) {
    if (selectedAnswer !== "" || !currentQuestion) return;

    setSelectedAnswer(answer);

    if (answer === currentQuestion.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (questionIndex + 1 < quizQuestions.length) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer("");
      setTimeLeft(20);
    } else {
      const finalProgress = saveQuizResult(score, quizQuestions.length);
      setProgress(finalProgress);
      setQuizFinished(true);
    }
  }

  function startMemory() {
    setMemoryCards(shuffleCards());
    setFlippedCards([]);
    setMoves(0);
    setMemoryFinished(false);
    setMode("memory");
  }

  function flipCard(id: number) {
    if (
      flippedCards.length >= 2 ||
      flippedCards.includes(id) ||
      memoryCards.find((card) => card.id === id)?.matched
    ) {
      return;
    }

    const nextFlipped = [...flippedCards, id];
    setFlippedCards(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((previous) => previous + 1);

      const first = memoryCards.find(
        (card) => card.id === nextFlipped[0]
      );
      const second = memoryCards.find(
        (card) => card.id === nextFlipped[1]
      );

      if (first && second && first.symbol === second.symbol) {
        setMemoryCards((previous) =>
          previous.map((card) =>
            nextFlipped.includes(card.id)
              ? { ...card, matched: true }
              : card
          )
        );
        setFlippedCards([]);
      } else {
        window.setTimeout(() => {
          setFlippedCards([]);
        }, 800);
      }
    }
  }

  function goHome() {
    setMode("home");
  }

  const level = Math.floor(progress.xp / 100) + 1;
  const levelXP = progress.xp % 100;

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={goHome}>
          <span className="brand-icon">✦</span>
          StudyQuest
        </button>

        <nav className="nav-links">
          <button onClick={goHome}>Home</button>
          <a href="#games">Games</a>
          <a href="#progress">My Progress</a>
        </nav>

        <div className="xp-pill">
          <span>⚡</span> {progress.xp} XP
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">LEARN · PLAY · LEVEL UP</span>
          <h1>
            Make learning
            <br />
            your next <span>adventure.</span>
          </h1>
          <p>
            Build your knowledge, challenge your brain and earn
            rewards while you learn.
          </p>
          <button
            className="primary-button"
            onClick={() =>
              document.getElementById("games")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore games <span>→</span>
          </button>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="hero-emoji">🚀</div>
          <div className="floating-card floating-top">⭐ Level {level}</div>
          <div className="floating-card floating-bottom">⚡ Keep learning!</div>
        </div>
      </section>

      <section className="stats-grid" id="progress">
        <div className="stat-card">
          <span className="stat-icon purple">⚡</span>
          <div>
            <p>Total XP</p>
            <h2>{progress.xp}</h2>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon orange">🏆</span>
          <div>
            <p>Current Level</p>
            <h2>{level}</h2>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon blue">📝</span>
          <div>
            <p>Quizzes Played</p>
            <h2>{progress.completedQuizzes}</h2>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon green">🧩</span>
          <div>
            <p>Memory Wins</p>
            <h2>{progress.completedMemoryGames}</h2>
          </div>
        </div>
      </section>

      <section className="level-section">
        <div className="level-heading">
          <div>
            <span className="eyebrow">YOUR JOURNEY</span>
            <h2>Level {level} progress</h2>
          </div>
          <strong>{levelXP}/100 XP</strong>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${levelXP}%` }}
          ></div>
        </div>
        <p className="muted">
          Earn XP by playing games and unlock your next level.
        </p>
      </section>

      {mode === "home" && (
        <section className="games-section" id="games">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PICK YOUR CHALLENGE</span>
              <h2>Choose your game</h2>
            </div>
            <span className="game-count">2 GAMES AVAILABLE</span>
          </div>

          <div className="game-grid">
            <article className="game-card quiz-card">
              <div className="game-art quiz-art">🧠</div>
              <span className="game-tag">KNOWLEDGE CHALLENGE</span>
              <h3>Quiz Arena</h3>
              <p>
                Test what you know with timed questions and instant
                feedback.
              </p>

              <div className="game-meta">
                <span>⏱ 20 sec / question</span>
                <span>⚡ Earn XP</span>
              </div>

              <div className="quiz-settings">
                <label>
                  Class group
                  <select
                    value={grade}
                    onChange={(event) => setGrade(event.target.value)}
                  >
                    <option value="6-8">Classes 6–8</option>
                    <option value="9-12">Classes 9–12</option>
                  </select>
                </label>

                <label>
                  Subject
                  <select
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                  >
                    <option value="All">All subjects</option>
                    <option value="Maths">Maths</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                  </select>
                </label>
              </div>

              <p className="question-count">
                {filteredQuestions.length} questions available
              </p>

              <button
                className="primary-button full-button"
                onClick={startQuiz}
                disabled={filteredQuestions.length === 0}
              >
                Start quiz <span>→</span>
              </button>
            </article>

            <article className="game-card memory-card">
              <div className="game-art memory-art">🧩</div>
              <span className="game-tag">BRAIN TRAINING</span>
              <h3>Memory Match</h3>
              <p>
                Flip the cards, find matching pairs and train your
                memory.
              </p>

              <div className="game-meta">
                <span>🎴 12 cards</span>
                <span>⚡ 50 XP reward</span>
              </div>

              <div className="memory-preview">
                {["🌍", "?", "📚", "?", "🧪", "?"].map((item, index) => (
                  <span key={index}>{item}</span>
                ))}
              </div>

              <button
                className="primary-button full-button"
                onClick={startMemory}
              >
                Play memory game <span>→</span>
              </button>
            </article>
          </div>
        </section>
      )}

      {mode === "quiz" && !quizFinished && currentQuestion && (
        <section className="game-panel">
          <div className="game-panel-top">
            <button className="back-button" onClick={goHome}>
              ← Back to games
            </button>
            <span className="game-tag">QUIZ ARENA</span>
          </div>

          <div className="quiz-info">
            <span>
              Question {questionIndex + 1} of {quizQuestions.length}
            </span>
            <span>Score: {score}</span>
          </div>

          <div className="question-progress">
            <div
              style={{
                width: `${((questionIndex + 1) / quizQuestions.length) * 100}%`,
              }}
            ></div>
          </div>

          <div className="timer-row">
            <span>⏱ Time remaining</span>
            <strong className={timeLeft <= 5 ? "timer-danger" : ""}>
              00:{String(timeLeft).padStart(2, "0")}
            </strong>
          </div>

          <span className="subject-label">
            {currentQuestion.subject}
          </span>
          <h2 className="question-title">{currentQuestion.question}</h2>

          <div className="answers-grid">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = option === currentQuestion.answer;
              const isSelected = option === selectedAnswer;

              let answerClass = "";

              if (selectedAnswer !== "") {
                if (isCorrect) answerClass = "correct-answer";
                else if (isSelected) answerClass = "wrong-answer";
              }

              return (
                <button
                  key={option}
                  className={`answer-button ${answerClass}`}
                  onClick={() => chooseAnswer(option)}
                  disabled={selectedAnswer !== ""}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {option}
                  {selectedAnswer !== "" && isCorrect && <b>✓</b>}
                  {isSelected && !isCorrect && <b>✕</b>}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== "" && (
            <div className="feedback-box">
              <strong>
                {selectedAnswer === "__TIME_UP__"
                  ? "Time is up!"
                  : selectedAnswer === currentQuestion.answer
                    ? "Correct answer! 🎉"
                    : "Not quite! Keep learning."}
              </strong>
              <p>{currentQuestion.explanation}</p>
              <button className="primary-button" onClick={nextQuestion}>
                {questionIndex + 1 === quizQuestions.length
                  ? "See my result"
                  : "Next question →"}
              </button>
            </div>
          )}
        </section>
      )}

      {mode === "quiz" && quizFinished && (
        <section className="result-panel">
          <div className="result-emoji">🏆</div>
          <span className="eyebrow">QUIZ COMPLETED</span>
          <h2>Great effort!</h2>
          <p>You finished your Quiz Arena challenge.</p>
          <div className="result-score">
            <strong>{score}/{quizQuestions.length}</strong>
            <span>Your score</span>
          </div>
          <p className="reward-text">
            ⚡ You earned {20 + score * 10} XP!
          </p>
          <button className="primary-button" onClick={goHome}>
            Back to dashboard →
          </button>
        </section>
      )}

      {mode === "memory" && (
        <section className="game-panel memory-panel">
          <div className="game-panel-top">
            <button className="back-button" onClick={goHome}>
              ← Back to games
            </button>
            <span className="game-tag">MEMORY MATCH</span>
          </div>

          {memoryFinished ? (
            <div className="memory-complete">
              <div className="result-emoji">🎉</div>
              <h2>All pairs matched!</h2>
              <p>You completed the game in {moves} moves.</p>
              <p className="reward-text">⚡ You earned 50 XP!</p>
              <button className="primary-button" onClick={startMemory}>
                Play again
              </button>
              <button className="secondary-button" onClick={goHome}>
                Back to dashboard
              </button>
            </div>
          ) : (
            <>
              <div className="memory-heading">
                <div>
                  <span className="eyebrow">FIND ALL THE PAIRS</span>
                  <h2>Memory Match</h2>
                </div>
                <div className="moves-pill">Moves: {moves}</div>
              </div>

              <p className="muted">
                Flip two cards at a time and find all 6 matching pairs.
              </p>

              <div className="memory-grid">
                {memoryCards.map((card) => {
                  const isFlipped =
                    flippedCards.includes(card.id) || card.matched;

                  return (
                    <button
                      key={card.id}
                      className={`memory-tile ${
                        isFlipped ? "tile-flipped" : ""
                      } ${card.matched ? "tile-matched" : ""}`}
                      onClick={() => flipCard(card.id)}
                      disabled={card.matched || flippedCards.length >= 2}
                      aria-label={
                        isFlipped ? card.symbol : "Hidden memory card"
                      }
                    >
                      {isFlipped ? card.symbol : "?"}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </section>
      )}

      <footer className="footer">
        <div className="brand">
          <span className="brand-icon">✦</span>
          StudyQuest
        </div>
        <p>Learn something new. Every single day.</p>
        <span>Made for curious minds ✨</span>
      </footer>
    </main>
  );
}
