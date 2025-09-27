import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Riyadvi</h1>
        <p className="text-gray-300 mb-8">
          Founded in 2021, Riyadvi Software Technologies is committed to delivering
          premium IT solutions for businesses worldwide.
        </p>

        <h2 className="text-2xl font-bold mb-4">Vision & Mission</h2>
        <p className="text-gray-400 mb-8">
          Our mission is to empower businesses with innovative software solutions.
          Our vision is to become a trusted digital transformation partner globally.
        </p>

        <h2 className="text-2xl font-bold mb-4">Awards</h2>
        <ul className="list-disc list-inside text-gray-400">
          <li>⭐ Star of Excellence Award – 2021</li>
        </ul>
      </main>
      <Footer />
    </>
  );
}
