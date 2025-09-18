export default function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>

      <p>
        Welcome to <strong>NewsNow</strong> – an independent news platform
        dedicated to delivering the most important stories from Israel and
        around the world, quickly and reliably.
      </p>

      <p>
        Our team of reporters and editors works around the clock to provide
        real-time updates on key events in politics, economy, culture,
        technology, and more.
      </p>

      <p>
        Our mission is to keep you informed with accurate and accessible
        reporting, helping you understand what’s happening around you – without
        unnecessary noise.
      </p>

      <div className="about-images">
        <img
          src="https://picsum.photos/400/200?random=1"
          alt="newsroom"
        />
        <img
          src="https://picsum.photos/400/200?random=2"
          alt="reporter"
        />
      </div>

      <p className="closing">
        Thank you for choosing us as your source of news. Stay tuned and stay
        informed!
      </p>
    </div>
  );
}
