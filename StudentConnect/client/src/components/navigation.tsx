import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`bg-white shadow-lg fixed w-full top-0 z-50 transition-shadow duration-300 ${
      isScrolled ? "shadow-xl" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="font-bold text-xl text-navy" data-testid="logo">
            Sujal B Murkute
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection("home")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("education")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-education"
            >
              Education
            </button>
            <button 
              onClick={() => scrollToSection("experience")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-experience"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection("projects")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-projects"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection("skills")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-skills"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection("contact")} 
              className="text-gray-600 hover:text-tech-blue transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? (
              <X className="text-navy h-6 w-6" />
            ) : (
              <Menu className="text-navy h-6 w-6" />
            )}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("home")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("education")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-education"
              >
                Education
              </button>
              <button 
                onClick={() => scrollToSection("experience")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-experience"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection("projects")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-projects"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("skills")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-skills"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection("contact")} 
                className="text-gray-600 hover:text-tech-blue transition-colors text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
