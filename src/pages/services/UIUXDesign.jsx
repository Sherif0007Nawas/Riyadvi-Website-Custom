import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function UIUXDesign() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold mb-6">UI/UX Design</h1>
        <p className="text-gray-300 mb-8">
          Design intuitive and engaging experiences that delight users and strengthen your brand.
        </p>

        <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
        <ul className="list-disc list-inside text-gray-400 mb-8">
          <li>User Research & Wireframes</li>
          <li>Prototyping & Testing</li>
          <li>Design Systems</li>
          <li>Mobile-First UX</li>
        </ul>

        <a href="/contact" className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl">
          Get a Quote
        </a>
      </main>
      <Footer />
    </>
  );
}
