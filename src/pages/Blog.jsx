import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PortfolioCard from "../components/PortfolioCard";

export default function Blog() {
  const posts = [
    { id: 1, title: "Top UI/UX Trends 2025", client: "By Team Riyadvi", image: "/portfolio/uiux.png" },
    { id: 2, title: "Why Businesses Need AR/VR", client: "By Team Riyadvi", image: "/portfolio/ar.png" },
    { id: 3, title: "Building Scalable Web Apps", client: "By Team Riyadvi", image: "/portfolio/bs.png" },
    { id: 4, title: "Digital Marketing in 2025", client: "By Team Riyadvi", image: "/portfolio/dm.png" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins">
        <h1 className="text-4xl font-bold text-center mb-12">Our Blog</h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post) => (
            <PortfolioCard key={post.id} title={post.title} client={post.client} image={post.image} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
