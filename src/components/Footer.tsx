
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-sand pt-16 pb-6">
      <div className="waves">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="log-pose mr-3">
                <div className="log-pose-needle animate-rotate"></div>
              </div>
              <span className="text-2xl font-onepiece text-strawhat">PORTFOLIO</span>
            </div>
            <p className="mb-4 text-sky">
              Embark on a journey through my creative portfolio. Just like the Straw Hat crew, 
              I'm always seeking new adventures and challenges!
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sand hover:text-strawhat transition-colors">
                <Github size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sand hover:text-strawhat transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sand hover:text-strawhat transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:example@example.com" className="text-sand hover:text-strawhat transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold mb-4 text-sky">Navigation</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-sand hover:text-strawhat transition-colors">Home</Link>
              <Link to="/about" className="text-sand hover:text-strawhat transition-colors">About</Link>
              <Link to="/projects" className="text-sand hover:text-strawhat transition-colors">Projects</Link>
              <Link to="/skills" className="text-sand hover:text-strawhat transition-colors">Skills</Link>
              <Link to="/contact" className="text-sand hover:text-strawhat transition-colors">Contact</Link>
            </nav>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold mb-4 text-sky">Get in Touch</h3>
            <p className="mb-2 text-sand">Email: example@example.com</p>
            <p className="mb-2 text-sand">Location: Grand Line, East Blue</p>
            <p className="text-sand">"I'm going to be King of the Developers!"</p>
          </div>
        </div>
        
        <div className="border-t border-ocean/30 mt-8 pt-8 text-center">
          <p className="text-sm text-sky">
            &copy; {currentYear} Portfolio. All rights reserved. Inspired by One Piece.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
