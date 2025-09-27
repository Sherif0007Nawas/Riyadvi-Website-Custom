import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Get in Touch</h1>
        <form className="grid gap-6">
          <input type="text" placeholder="Your Name" className="p-3 rounded-lg bg-gray-900 border border-gray-700" />
          <input type="email" placeholder="Your Email" className="p-3 rounded-lg bg-gray-900 border border-gray-700" />
          <textarea placeholder="Your Message" rows="5" className="p-3 rounded-lg bg-gray-900 border border-gray-700"></textarea>
          <button type="submit" className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl">Send Message</button>
        </form>

        <div className="mt-12 text-center">
          <a href="https://calendly.com/riyadvi/consultation" target="_blank" className="underline text-gold">
            📅 Book a Free Consultation
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
