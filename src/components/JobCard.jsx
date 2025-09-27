export default function JobCard({ role, dept, location }) {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 hover:border-gold border border-gray-800 transition">
      <h3 className="font-semibold text-lg">{role}</h3>
      <p className="text-gray-400 text-sm">Dept: {dept}</p>
      <p className="text-gray-400 text-sm">Location: {location}</p>
      <a href="/contact" className="mt-3 inline-block text-gold">Apply Now →</a>
    </div>
  );
}
