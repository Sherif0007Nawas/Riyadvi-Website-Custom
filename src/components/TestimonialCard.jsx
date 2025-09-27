export default function TestimonialCard({ name, photo, quote }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-gold hover:scale-105 transition-transform duration-300">
      <img
        src={photo}
        alt={name}
        className="mx-auto rounded-full w-20 h-20 object-cover mb-4"
      />
      <p className="italic text-gray-300">“{quote}”</p>
      <h4 className="mt-3 font-semibold">{name}</h4>
    </div>
  );
}
