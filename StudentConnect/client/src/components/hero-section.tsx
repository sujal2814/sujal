import { Download, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import professionalPortrait from "@assets/IMG_6318_1756016768882.jpeg";

export default function HeroSection() {
  const handleDownloadResume = () => {
    window.open("/api/download-resume", "_blank");
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-r from-navy to-gray-800 text-white relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight" data-testid="hero-name">
              Sujal B Murkute
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-400" data-testid="hero-title">
              Electronics & Communication Engineer
            </h2>
            <p className="text-lg mb-4 text-gray-300" data-testid="hero-summary">
              Dedicated Electronics & Communication Engineering student with hands-on experience in{" "}
              <span className="text-blue-400 font-semibold">embedded systems</span>,{" "}
              <span className="text-blue-400 font-semibold">PCB fabrication design</span>, and{" "}
              <span className="text-blue-400 font-semibold">VLSI ASIC development</span>. 
              Currently interning at DRDO's Aeronautical Development Establishment under IATS (Integration Avionics Testing Systems), working on UAV systems and mission-critical avionics testing.
            </p>
            <p className="text-lg mb-8 text-gray-300" data-testid="hero-description">
              Passionate about creating innovative solutions in IoT, autonomous systems, and next-generation electronic technologies. 
              Proven track record in project development with expertise in wireless charging systems, emergency response solutions, and power management technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleDownloadResume}
                className="bg-tech-blue hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors"
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              <Button
                onClick={scrollToContact}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-navy px-8 py-3 rounded-lg font-semibold transition-colors"
                data-testid="button-contact"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          <div className="text-center">
            <div className="relative">
              {/* Professional backdrop */}
              <div className="absolute -inset-4 bg-gradient-to-r from-tech-blue/20 via-white/30 to-blue-400/20 rounded-full blur-2xl"></div>
              
              {/* Main image container */}
              <div className="w-80 h-80 mx-auto rounded-full overflow-hidden shadow-2xl border-8 border-white/50 backdrop-blur-sm bg-gradient-to-br from-white/90 to-tech-blue/10 relative" data-testid="hero-avatar">
                {/* Professional overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-tech-blue/20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/10 via-transparent to-transparent"></div>
                
                {/* Image */}
                <img 
                  src={professionalPortrait} 
                  alt="Sujal B Murkute - Electronics & Communication Engineer"
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: '50% 25%'
                  }}
                />
                
                {/* Professional frame effect */}
                <div className="absolute inset-0 rounded-full shadow-inner border-2 border-white/20"></div>
              </div>
              
              {/* Tech accent rings */}
              <div className="absolute inset-0 rounded-full border-2 border-tech-blue/30 animate-pulse"></div>
              <div className="absolute -inset-2 rounded-full border border-blue-400/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
