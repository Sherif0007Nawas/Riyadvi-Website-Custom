export default function StickyWidgets() {
  return (
    <>
      <a
        href="https://calendly.com/YOUR_USERNAME/YOUR_MEETING"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gold text-black px-4 py-3 rounded-full shadow-lg hover:bg-yellow-500 transition z-50 flex items-center gap-2"
      >
        📅 Book Consultation
      </a>
      <a
        href="https://wa.me/YOUR_PHONE_NUMBER"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition z-50 flex items-center gap-2"
      >
        💬 Chat on WhatsApp
      </a>
    </>
  );
}
