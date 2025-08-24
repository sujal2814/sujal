import { Mail, Phone, MapPin, University, Download, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
  const handleDownloadResume = () => {
    window.open("/api/download-resume", "_blank");
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:murkutesujal123@gmail.com";
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+917411047106";
  };

  const handleLinkedInClick = () => {
    window.open("https://www.linkedin.com/in/sujal-murkute-b91aa531b/", "_blank");
  };

  return (
    <section id="contact" className="py-16 bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="contact-title">
          Get In Touch
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6" data-testid="contact-info-title">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div 
                className="flex items-center space-x-4 cursor-pointer hover:text-tech-blue transition-colors" 
                onClick={handleEmailClick}
                data-testid="contact-email"
              >
                <Mail className="text-tech-blue text-xl w-6" />
                <span>murkutesujal123@gmail.com</span>
              </div>
              <div 
                className="flex items-center space-x-4 cursor-pointer hover:text-tech-blue transition-colors" 
                onClick={handlePhoneClick}
                data-testid="contact-phone"
              >
                <Phone className="text-tech-blue text-xl w-6" />
                <span>+91 7411047106</span>
              </div>
              <div className="flex items-center space-x-4" data-testid="contact-location">
                <MapPin className="text-tech-blue text-xl w-6" />
                <span>Belgaum, Karnataka, 590011</span>
              </div>
              <div className="flex items-center space-x-4" data-testid="contact-university">
                <University className="text-tech-blue text-xl w-6" />
                <span>Jain College of Engineering</span>
              </div>
              <div 
                className="flex items-center space-x-4 cursor-pointer hover:text-tech-blue transition-colors" 
                onClick={handleLinkedInClick}
                data-testid="contact-linkedin"
              >
                <Linkedin className="text-tech-blue text-xl w-6" />
                <span>LinkedIn Profile</span>
              </div>
            </div>

            <div className="mt-8">
              <div className="w-full h-48 bg-white/10 rounded-lg flex items-center justify-center" data-testid="contact-tech-showcase">
                <div className="text-center">
                  <University className="text-6xl text-white/30 mx-auto mb-4" />
                  <p className="text-white/60">Technology Showcase</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6" data-testid="contact-cta-title">
              Ready to Connect?
            </h3>
            <p className="text-gray-300 mb-8" data-testid="contact-description">
              I'm actively seeking opportunities in embedded systems, VLSI design, and IoT development. 
              Let's discuss how my technical expertise and passion for innovation can contribute to your team.
            </p>
            
            <div className="space-y-4">
              <Button
                onClick={handleDownloadResume}
                className="w-full bg-tech-blue hover:bg-blue-600 px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
                data-testid="button-download-complete-resume"
              >
                <Download className="mr-3 h-5 w-5" />
                Download Complete Resume
              </Button>
              
              <div className="grid grid-cols-3 gap-3">
                <Button
                  onClick={handleEmailClick}
                  className="bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                  data-testid="button-email"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email
                </Button>
                <Button
                  onClick={handlePhoneClick}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                  data-testid="button-call"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call
                </Button>
                <Button
                  onClick={handleLinkedInClick}
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                  data-testid="button-linkedin"
                >
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
