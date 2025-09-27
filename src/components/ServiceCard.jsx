export default function ServiceCard({ title, description, icon }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-gold hover:scale-105 transition-transform duration-300">
  

      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
