import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function DigitalMarketing() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold mb-6">Digital Marketing</h1>
        <p className="text-gray-300 mb-8">
          Maximize your reach with SEO, social media, and performance marketing strategies.
        </p>

        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <ul className="list-disc list-inside text-gray-400 mb-8">
          <li>SEO Optimization</li>
          <li>Google & Meta Ads</li>
          <li>Content Marketing</li>
          <li>Analytics & Tracking</li>
        </ul>

        <a href="/contact" className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl">
          Get a Quote
        </a>
      </main>
      <Footer />
    </>
  );
}
