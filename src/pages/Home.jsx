import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import PortfolioCard from "../components/PortfolioCard";
import FadeInSection from "../components/FadeInSection";
import { Link } from "react-router-dom";
import { services } from "../data/services";

export default function Home() {


  const portfolio = [
    { id: 1, title: "E-commerce Platform", client: "ATS Corporation", image: "/portfolio/ecommerce.jpeg" },
    { id: 2, title: "Mobile Banking App", client: "Axis Private Ltd", image: "/portfolio/mobile-banking.jpg" },
    { id: 3, title: "AR/VR Training", client: "Global Inc", image: "/portfolio/R.jpeg" },
  ];

  const testimonials = [
    { name: "John Doe", photo: "/testimonials/Ma.jpg", quote: "Riyadvi transformed our digital presence!" },
    { name: "Sarah Lee", photo: "/testimonials/wo.jpg", quote: "Amazing UI/UX and reliable team." },
    { name: "Michael Chen", photo: "/testimonials/m.jpg", quote: "Their app development boosted our business growth." },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-black text-white font-poppins">
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-[url('/hero-bg.jpg')] bg-cover bg-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Custom Software & Digital Solutions to{" "}
            <span className="text-gold">Grow Your Business</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl">
            Web & App Development, UI/UX Design, and Business Strategy – all tailored to your needs.
          </p>
          <a href="/contact" className="mt-6 px-6 py-3 rounded-2xl text-lg bg-gold hover:bg-yellow-500">
            Book a Free Consultation
          </a>
        </section>


{/* Services Section */}
 <section id="services" className="py-20 px-8 max-w-6xl mx-auto">
      <h2 className="text-center text-3xl font-bold mb-12">Our Core Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <FadeInSection key={i} delay={i * 0.1}>
            <Link to={`/services/${s.id}`}>
              <ServiceCard title={s.title} description={s.description} icon={s.icon} />
            </Link>
          </FadeInSection>
        ))}
      </div>
    </section>


{/* Portfolio Section */}
<section className="py-20 px-8 max-w-6xl mx-auto">
  <h2 className="text-center text-3xl font-bold mb-12">Our Work</h2>
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
    {portfolio.map((p, i) => (
      <FadeInSection key={p.id} delay={i * 0.1}>
        <PortfolioCard title={p.title} client={p.client} image={p.image} />
      </FadeInSection>
    ))}
  </div>
</section>

{/* Testimonials Section */}
<section className="py-20 px-8 bg-gray-950">
  <h2 className="text-center text-3xl font-bold mb-12">Testimonials</h2>
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {testimonials.map((t, i) => (
      <FadeInSection key={i} delay={i * 0.1}>
        <TestimonialCard name={t.name} photo={t.photo} quote={t.quote} />
      </FadeInSection>
    ))}
  </div>
</section>

{/* Section */}
<section className="py-20 px-6 bg-gray-900 text-center max-w-4xl mx-auto rounded-2xl mt-16">
   <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
  <div className="max-w-4xl mx-auto">
   <p className="text-gray-300 mb-6">  Since 2021, Business Health Checkup, End-to-End Solutions</p> 
  </div>
 
</section>
 


{/* Lead Magnet Section */}
<section className="py-20 px-6 bg-gray-900 text-center max-w-4xl mx-auto rounded-2xl mt-16">
  <h2 className="text-3xl font-bold mb-4">Download Our Software Project Planning Guide</h2>
  <p className="text-gray-300 mb-6">
    Get your free guide to plan, manage, and deliver software projects efficiently.
  </p>

  <form
    action="https://YOUR_MAILCHIMP_FORM_URL" // replace with your Mailchimp form action URL
    method="POST"
    className="flex flex-col sm:flex-row justify-center items-center gap-4"
    target="_blank"
  >
    <input
      type="email"
      name="EMAIL"
      placeholder="Enter your email"
      required
      className="p-3 rounded-lg w-full sm:w-auto flex-1 bg-black border border-gray-700 text-white"
    />
    <button
      type="submit"
      className="px-6 py-3 bg-gold hover:bg-yellow-500 rounded-2xl font-semibold"
    >
      Download Now
    </button>
  </form>
</section>

{/* Sticky Calendly Button */}
<a
  href="https://calendly.com/YOUR_USERNAME/YOUR_MEETING"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-gold text-black px-4 py-3 rounded-full shadow-lg hover:bg-yellow-500 transition z-50 flex items-center gap-2"
>
  📅 Book Consultation
</a>

{/* Sticky WhatsApp Chat */}
<a
  href="https://wa.me/YOUR_PHONE_NUMBER"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-20 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition z-50 flex items-center gap-2"
>
  💬 Chat on WhatsApp
</a>



      </main>
      <Footer />
    </>
  );
}
