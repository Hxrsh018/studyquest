
const games = [
  {
    number: "01",
    title: "Maths Arena",
    description: "Solve number puzzles, equations and brain challenges.",
    icon: "∑",
    color: "purple",
    tag: "LOGIC & NUMBERS",
  },
  {
    number: "02",
    title: "Science Explorer",
    description: "Explore physics, chemistry, biology and space.",
    icon: "⚛",
    color: "blue",
    tag: "DISCOVER SCIENCE",
  },
  {
    number: "03",
    title: "Word Wizard",
    description: "Build vocabulary and master grammar through play.",
    icon: "Aa",
    color: "pink",
    tag: "LANGUAGE SKILLS",
  },
  {
    number: "04",
    title: "Memory Match",
    description: "Match pairs, remember facts and train your brain.",
    icon: "▦",
    color: "orange",
    tag: "BRAIN TRAINING",
  },
];

const features = [
  {
    icon: "🎯",
    title: "Daily Missions",
    description: "Small learning goals to complete every day.",
  },
  {
    icon: "🏆",
    title: "Earn Rewards",
    description: "Collect XP, stars and achievement badges.",
  },
  {
    icon: "📈",
    title: "Track Progress",
    description: "See your learning journey level by level.",
  },
];

export default function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="StudyQuest home">
          <span className="brand-mark">S</span>
          <span>
            Study<span className="brand-accent">Quest</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#games">Explore Games</a>
          <a href="#missions">Daily Quest</a>
          <a href="#features">How It Works</a>
        </nav>

        <a className="top-cta" href="#games">
          Start Exploring <span>↗</span>
        </a>
      </header>

      <section className="hero section-width" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR LEARNING ADVENTURE STARTS HERE
          </div>

          <h1>
            Learn smarter.
            <br />
            Play <span className="gradient-text">bigger.</span>
          </h1>

          <p className="hero-description">
            Turn everyday learning into exciting quests.
            Explore subjects, solve challenges and celebrate
            every little victory.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#games">
              Explore Games <span>→</span>
            </a>
            <a className="secondary-button" href="#features">
              Discover how it works
            </a>
          </div>

          <div className="hero-note">
            <span className="note-icon">✦</span>
            Made for curious minds in Classes 6–12
          </div>
        </div>

        <div className="hero-art" aria-label="Learning adventure illustration">
          <div className="art-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="floating-card floating-top">
            <span className="mini-icon">⚡</span>
            <span>
              <strong>Level up!</strong>
              <small>Every answer counts</small>
            </span>
          </div>

          <div className="quest-planet">
            <div className="planet-ring" />
            <div className="planet-face">
              <span className="planet-star star-one">✦</span>
              <span className="planet-star star-two">✧</span>
              <span className="planet-symbol">S</span>
            </div>
          </div>

          <div className="floating-card floating-bottom">
            <span className="trophy-icon">🏆</span>
            <span>
              <strong>Your next reward</strong>
              <small>Keep discovering</small>
            </span>
          </div>

          <span className="art-spark spark-one">✦</span>
          <span className="art-spark spark-two">✧</span>
          <span className="art-spark spark-three">✦</span>
        </div>
      </section>

      <section className="stats-strip section-width" aria-label="Platform highlights">
        <div className="stat-item">
          <span className="stat-icon">🎮</span>
          <span><strong>4</strong><small>Game zones planned</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">📚</span>
          <span><strong>6–12</strong><small>Classes covered</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⭐</span>
          <span><strong>XP</strong><small>Earn as you learn</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🚀</span>
          <span><strong>100%</strong><small>Learning adventure</small></span>
        </div>
      </section>

      <section className="games-section section-width" id="games">
        <div className="section-heading">
          <div>
            <span className="section-kicker">PICK YOUR ADVENTURE</span>
            <h2>Explore game worlds</h2>
            <p>Choose a world and get ready for a new challenge.</p>
          </div>
          <span className="coming-label">GAME ZONES</span>
        </div>

        <div className="game-grid">
          {games.map((game) => (
            <article className={`game-card ${game.color}`} key={game.number}>
              <div className="game-card-top">
                <span className="game-number">{game.number}</span>
                <span className="game-icon">{game.icon}</span>
              </div>
              <span className="game-tag">{game.tag}</span>
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <a className="game-link" href="#missions">
                Explore zone <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="quest-section section-width" id="missions">
        <div className="quest-panel">
          <div className="quest-copy">
            <span className="section-kicker light-kicker">YOUR NEXT ADVENTURE</span>
            <h2>One small quest.<br />One big achievement.</h2>
            <p>
              Build a learning habit with short challenges.
              Your journey begins with your first mission.
            </p>
            <a className="quest-button" href="#games">
              Find a game <span>→</span>
            </a>
          </div>
          <div className="quest-visual">
            <div className="quest-circle">
              <span className="quest-trophy">🏆</span>
              <span className="quest-spark">✦</span>
            </div>
            <div className="quest-chip chip-one">+ XP</div>
            <div className="quest-chip chip-two">★ Reward</div>
          </div>
        </div>
      </section>

      <section className="features-section section-width" id="features">
        <div className="section-heading centered-heading">
          <span className="section-kicker">THE STUDYQUEST WAY</span>
          <h2>Learning that feels like play</h2>
          <p>Simple goals, exciting rewards and progress you can see.</p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer section-width">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">S</span>
          <span>Study<span className="brand-accent">Quest</span></span>
        </a>
        <p>Learn. Play. Level Up.</p>
        <span className="footer-note">A learning project for curious minds.</span>
      </footer>
    </main>
  );
}
