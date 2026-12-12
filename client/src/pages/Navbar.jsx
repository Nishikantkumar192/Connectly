
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "/home-page" },
    { name: "Create-post", to: "/create-post" },
    { name: "Services", to: "/services" },
    { name: "Contact", to: "/contact" },
    {name: "Sign-in", to:"/Sign-in"},
  ];

  return (
    <nav className="w-full bg-[#101827] px-6 md:px-[8%] h-[75px] flex items-center justify-between sticky top-0 z-50">

      {/* Logo */}
      <Link
        to="/home-page"
        className="text-2xl font-extrabold tracking-wider text-white"
      >
        Connectly<span className="text-indigo-400">.</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.to}
            className="text-gray-300 text-sm hover:text-indigo-400 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-white text-3xl"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Navigation */}
      <div
        className={`${
          isOpen ? "flex" : "hidden"
        } md:hidden absolute top-[75px] left-0 w-full bg-[#101827] px-6 pb-6 flex-col gap-5`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.to}
            onClick={() => setIsOpen(false)}
            className="text-gray-300 text-sm hover:text-indigo-400 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
