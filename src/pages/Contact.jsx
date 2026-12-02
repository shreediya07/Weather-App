
import { useState } from "react";
import { Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";

// Main Contact page component
export default function Contact() {

  // Track whether the contact form has been submitted
  const [submitted, setSubmitted] = useState(false);

  // Store the values entered by the user
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    // Display a success message after submission
    setSubmitted(true);

    // Reset the form fields after submission
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="inner-page contact-page">

      {/* Introduction section of the Contact page */}
      <div className="page-intro">
        <span className="hero-kicker">GET IN TOUCH</span>

        <h1>
          We’d love to
          <br />
          <span>hear from you.</span>
        </h1>

        <p>
          Have a question or a suggestion? Send a message using the form below.
        </p>
      </div>

      <div className="contact-layout">

        {/* Display contact information */}
        <aside className="contact-aside">
          <span className="contact-icon">
            <MessageCircle size={26} />
          </span>

          <h2>Let’s talk</h2>
          <p>Your feedback helps make this project better.</p>

          {/* Contact method information */}
          <div className="contact-method">
            <Mail size={17} />
            Weatherly project feedback
          </div>
        </aside>

        {/* Contact form for collecting user messages */}
        <form className="contact-form" onSubmit={handleSubmit}>

          {/* Show confirmation after successful form submission */}
          {submitted && (
            <div className="success-message">
              <CheckCircle2 size={18} />
              Thanks! Your message has been recorded in this demo.
            </div>
          )}

          {/* Input field for the user's name */}
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
            />
          </label>

          {/* Input field for the user's email address */}
          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </label>

          {/* Text area for writing a message */}
          <label>
            Message
            <textarea
              required
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message..."
            />
          </label>

          {/* Button to submit the contact form */}
          <button
            className="search-button submit-button"
            type="submit"
          >
            <Send size={17} />
            Send message
          </button>

          {/* Inform users that this is a demonstration form */}
          <p className="form-note">
            Demo form only — it does not send email to a server.
          </p>

        </form>
      </div>
    </div>
  );
}
