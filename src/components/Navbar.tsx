
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Anchor, Map, Skull } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const navItems = [
    { name: "Home", path: "/", icon: <Anchor className="mr-2 h-4 w-4" /> },
    { name: "About", path: "/about", icon: <Skull className="mr-2 h-4 w-4" /> },
    { name: "Projects", path: "/projects", icon: <Map className="mr-2 h-4 w-4" /> },
    { name: "Skills", path: "/skills", icon: <Skull className="mr-2 h-4 w-4" /> },
    { name: "Contact", path: "/contact", icon: <Anchor className="mr-2 h-4 w-4" /> },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-sand/95 backdrop-blur-sm shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link 
          to="/" 
          className="flex items-center"
          onClick={closeMenu}
        >
          <div className="log-pose mr-3">
            <div className="log-pose-needle animate-rotate"></div>
          </div>
          <span className="text-2xl font-onepiece text-strawhat">PORTFOLIO</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "nav-item",
                location.pathname === item.path ? "text-strawhat font-bold" : "text-navy"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          className="md:hidden p-2"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
        >
          {isOpen ? (
            <X className="h-6 w-6 text-strawhat" />
          ) : (
            <Menu className="h-6 w-6 text-navy" />
          )}
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 bg-sand/95 z-40 flex flex-col pt-24 px-8 md:hidden transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col space-y-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "text-xl font-medium flex items-center py-2 border-b border-log/30",
                location.pathname === item.path ? "text-strawhat font-bold" : "text-navy"
              )}
              onClick={closeMenu}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
