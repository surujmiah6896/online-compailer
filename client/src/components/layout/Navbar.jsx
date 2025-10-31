import { useState } from "react";
import { Link } from "react-router-dom"
import { FaSignOutAlt, FaTicketAlt, FaBars, FaTimes, FaExchangeAlt, FaHome, FaUserMinus } from "react-icons/fa";
import { Button } from "../../widgets/Button";

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <nav className="bg-neutral-800 text-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex-shrink-0 flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-xl flex sm:justify-center flex-col sm:flex-row sm:items-center gap-2 font-bold text-white">
                <FaExchangeAlt className="text-white" size={24} />
                <span className="hidden sm:inline">Online Compiler</span>
                <span className="sm:hidden">Compiler</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:ml-6 md:flex md:space-x-4">
            <Link
              to="/"
              className="flex items-center text-gray-300 hover:text-white"
            >
              <FaHome className="mr-2" />
              <span>Home</span>
            </Link>
          </div>

          <div className="hidden md:ml-6 md:flex md:space-x-4">
            <Link
              to="/"
              className="flex items-center text-gray-300 hover:text-white"
            >
              <FaSignOutAlt className="mr-2" />
              <span>Sign Out</span>
            </Link>
          </div>

          <div className="sm:hidden">
            <Button
            //   onClick={handleLogout}
              className="flex items-center justify-center w-10 h-10 bg-white text-zinc-800 rounded-full"
              title="Logout"
            >
              <FaBars size={16} />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar
