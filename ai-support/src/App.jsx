import Chatbot from "./Chatbot";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>SupportAI</h2>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Transform Customer Support With AI</h1>

        <p>
          Provide 24/7 intelligent customer support with
          lightning-fast AI responses.
        </p>

        <button>Get Started</button>
      </section>

      <section id="features" className="features">
        <div className="card">
          <h3>24/7 Support</h3>
          <p>Always available for customers.</p>
        </div>

        <div className="card">
          <h3>Fast Responses</h3>
          <p>Instant AI powered answers.</p>
        </div>

        <div className="card">
          <h3>AI Assistant</h3>
          <p>Smart customer support automation.</p>
        </div>

        <div className="card">
          <h3>Customer Satisfaction</h3>
          <p>Improve support quality and speed.</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea placeholder="Message"></textarea>

        <button>Send Message</button>
      </section>

      <Chatbot />
    </>
  );
}

export default App;