import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function WebDevelopment() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold mb-6">Web Development</h1>
        <p className="text-gray-300 mb-8">
          Transform your digital presence with responsive, SEO-friendly websites.
        </p>
        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <ul className="list-disc list-inside text-gray-400">
          <li>Responsive Design</li>
          <li>SEO Optimized</li>
          <li>Fast & Secure</li>
          <li>Scalable Architecture</li>
        </ul>
      </main>
      <Footer />
    </>
  );
}
