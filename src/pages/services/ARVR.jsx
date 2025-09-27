import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ARVR() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold mb-6">AR/VR Solutions</h1>
        <p className="text-gray-300 mb-8">
          Immerse your customers with Augmented and Virtual Reality solutions.
        </p>

        <h2 className="text-2xl font-bold mb-4">Use Cases</h2>
        <ul className="list-disc list-inside text-gray-400 mb-8">
          <li>Training & Simulations</li>
          <li>Virtual Tours</li>
          <li>Retail & E-Commerce</li>
          <li>Healthcare Applications</li>
        </ul>

        <a href="/contact" className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl">
          Get a Quote
        </a>
      </main>
      <Footer />
    </>
  );
}
