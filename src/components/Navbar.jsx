import { Link } from "react-router-dom";


export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-lg z-50 px-6 py-4 flex justify-between items-center border-b border-gray-800">
      
      <Link to="home" smooth={true} duration={500} className="px-6 py-3 text-2xl font-bold bg-gold hover:bg-yellow-500 rounded-2xl">
        Riyadvi
      </Link>
      <div className="hidden md:flex gap-6 ">
      

              <Link to="/" smooth={true} duration={500}    className="text-gold hover:text-yellow-500  font-semibold">
          Home
        </Link>


        <Link to="/services" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
        Services
        </Link>
        <Link to="/portfolio" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
          Portfolio
        </Link>
        <Link to="about" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
          About
        </Link>
        <Link to="/blog" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
          Blog
        </Link>
        <Link to="/careers" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
          Careers
        </Link>
        <Link to="/contact" smooth={true} duration={500} className="text-gold hover:text-yellow-500  font-semibold">
          Contact
        </Link>
      </div>
    </nav>
  );
}
