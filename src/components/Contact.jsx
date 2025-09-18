export default function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <p>
        We’d love to hear from you! Whether you have feedback, questions, or
        news tips, feel free to reach out.
      </p>

      <div className="contact-info">
        <p><strong>Email:</strong> contact@newsnow.com</p>
        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
        <p><strong>Address:</strong> 123 Main Street, Tel Aviv, Israel</p>
      </div>

      <form className="contact-form">
        <label>
          Name:
          <input type="text" placeholder="Your Name" />
        </label>

        <label>
          Email:
          <input type="email" placeholder="Your Email" />
        </label>

        <label>
          Message:
          <textarea placeholder="Write your message here..." />
        </label>

        <button type="submit">Send</button>
      </form>
    </div>
  );
}
