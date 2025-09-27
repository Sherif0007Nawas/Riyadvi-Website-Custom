export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-8 text-center">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Riyadvi Software Technologies. All rights reserved.
      </p>
      <div className="mt-4 flex justify-center gap-6 text-gray-500">
        <a href="https://facebook.com" target="_blank">Facebook</a>
        <a href="https://linkedin.com" target="_blank">LinkedIn</a>
        <a href="https://instagram.com" target="_blank">Instagram</a>
      </div>
    </footer>
  );
}
