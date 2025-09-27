export default function PortfolioCard({ title, client, image }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-gold hover:scale-105 transition-transform duration-300">
      <img src={image} alt={title} className="rounded-t-2xl w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-400 text-sm">Client: {client}</p>
      </div>
    </div>
  );
}
