import "./App.css";

function App() {
  return (
    <div className="container">

      <header className="navbar">
        <h2 className="logo">React Learning</h2>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">

        <div className="hero-text">
          <h1>Welcome to React JS</h1>

          <p>
            Build Modern, Fast and Responsive Websites with React.
          </p>

          <button>Get Started</button>
        </div>

        <div className="hero-image">
          <img
            src="https://picsum.photos/500/350"
            alt="Hero"
          />
        </div>

      </section>

    </div>
  );
}

export default App;