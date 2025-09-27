import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AppDevelopment() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold mb-6">App Development</h1>
        <p className="text-gray-300 mb-8">
          Build high-performance mobile applications that delight users and drive business growth.
        </p>

        <h2 className="text-2xl font-bold mb-4">The Problem</h2>
        <p className="text-gray-400 mb-8">
          Many businesses struggle to deliver mobile-first experiences to their customers.
        </p>

        <h2 className="text-2xl font-bold mb-4">Our Solution</h2>
        <p className="text-gray-400 mb-8">
          We create secure, scalable, and cross-platform apps with React Native and Flutter.
        </p>

        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <ul className="list-disc list-inside text-gray-400 mb-8">
          <li>Cross-Platform Support</li>
          <li>Modern UI/UX</li>
          <li>Offline Capabilities</li>
          <li>Push Notifications</li>
        </ul>

        <a href="/contact" className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl">
          Get a Quote
        </a>
      </main>
      <Footer />
    </>
  );
}
