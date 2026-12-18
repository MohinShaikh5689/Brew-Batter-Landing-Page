import { useState, FormEvent } from "react";
import axios from "axios";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      await axios.post("https://brewbatter-backend.vercel.app/api/v1/controller/send-mail", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });

      setSubmitStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus({
        type: "error",
        message: "Sorry, there was an error sending your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="wrap band duo">
      <div>
        <h2>Visit us</h2>


        <address className="not-italic">
          <p>Shop No. 2, Fandole Road, opposite Amjadiya School,<br />
            Fandole Nagar, Gaibi Nagar, Bhiwandi, Maharashtra 421302</p>
          <p className="mt-3"><a href="https://www.google.com/maps?cid=3787366620464872588">Open in Google Maps</a></p>
          <p className="mt-5"><a href="tel:+917304621356">Call 073046 21356</a></p>
        </address>
        <p className="mt-5"><a href="https://wa.me/917304621356">Message us on WhatsApp</a><br />
          <a href="https://www.instagram.com/brewbatterbhiwandi/">@brewbatterbhiwandi</a></p>
        <p className="mt-5">Also available on Jedlo and CrisFood.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <h3>Send a message</h3>
        <label>Name<input id="name" required autoComplete="name" value={formData.name} onChange={handleChange} /></label>
        <label>Email<input type="email" id="email" required autoComplete="email" value={formData.email} onChange={handleChange} /></label>
        <label>Phone (optional)<input type="tel" id="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} /></label>
        <label>Message<textarea id="message" rows={3} required value={formData.message} onChange={handleChange} /></label>
        <button className="action" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</button>
        <p role="status">{submitStatus.message}</p>
      </form>
    </section>
  );
};

export default ContactSection;


