import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JobCard from "../components/JobCard";

export default function Careers() {
  const jobs = [
    { id: 1, role: "Frontend Developer", dept: "Engineering", location: "Remote" },
    { id: 2, role: "UI/UX Designer", dept: "Design", location: "Remote" },
    { id: 3, role: "Digital Marketing Executive", dept: "Marketing", location: "On-site" },
    { id: 4, role: "Backend Developer", dept: "Engineering", location: "Remote" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-black text-white px-6 py-32 font-poppins max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">Careers at Riyadvi</h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              role={job.role}
              dept={job.dept}
              location={job.location}
            />
          ))}
        </div>

        <p className="text-center text-gray-400 mt-12">
          Don’t see a role that fits?{" "}
          <a href="/contact" className="text-gold underline">
            Contact us
          </a>{" "}
          to share your profile.
        </p>
      </main>
      <Footer />
    </>
  );
}
