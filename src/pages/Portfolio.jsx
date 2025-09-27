import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PortfolioCard from "../components/PortfolioCard";

export default function Portfolio() {
  const projects = [
    { id: 1, title: "E-commerce Platform", client: "Ats Corporation", image: "/portfolio/ecommerce.jpeg" },
    { id: 2, title: "Mobile Banking App", client: "Axis pvt Ltd", image: "/portfolio/mobile-banking.jpg" },
    { id: 3, title: "AR/VR Training", client: "Global Inc", image: "/portfolio/R.jpeg" },
    { id: 4, title: "3D Product Showcase", client: "Design Studio", image: "/portfolio/3d.jpg" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold text-center mb-12">Our Portfolio</h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((p) => (
            <PortfolioCard key={p.id} title={p.title} client={p.client} image={p.image} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
