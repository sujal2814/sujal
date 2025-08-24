import { Zap, Battery, ShieldAlert, Radio } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import evChargingSystem from "@assets/generated_images/EV_wireless_charging_system_9468da82.png";
import batteryManagement from "@assets/generated_images/Battery_management_system_30508999.png";
import gpsEmergency from "@assets/generated_images/GPS_emergency_response_system_bad63c11.png";
import dynamicCharging from "@assets/generated_images/Dynamic_wireless_charging_road_bceed4a2.png";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Next-gen EV Charging System",
      description: "Designed a next-gen EV charging system with wireless power transfer, integrated with a custom-built mobile app enabling smart reservation, user-controlled charging, and real-time vehicle data logging.",
      skills: ["Wireless Charging", "Mobile App", "IoT Integration"],
      colors: ["blue", "green", "yellow"],
      icon: Zap,
      bgColor: "from-blue-50 to-green-50",
    },
    {
      title: "Autonomous Power Management",
      description: "Designed and implemented an autonomous dual-battery power management system for EVs with real-time mobile app integration for monitoring battery health, seamless power source switching, and regenerative charging using kinetic energy.",
      skills: ["Battery Management", "Autonomous Systems", "Regenerative Energy"],
      colors: ["green", "blue", "purple"],
      icon: Battery,
      bgColor: "from-green-50 to-blue-50",
    },
    {
      title: "GEARS - GPS-Enabled Accident Response",
      description: "Developed an IoT-based GPS-Enabled Accident Response System that detects vehicle crashes in real time and automatically sends GPS location via SMS and initiates calls to preconfigured emergency contacts using GSM modules.",
      skills: ["Emergency Response", "GPS Technology", "GSM Module"],
      colors: ["red", "blue", "orange"],
      icon: ShieldAlert,
      bgColor: "from-red-50 to-orange-50",
    },
    {
      title: "Dynamic Wireless Charging Analysis",
      description: "Designed and analyzed a road-embedded dynamic wireless charging system for EVs using transmitter-receiver coils and mutual induction, enabling in-motion energy transfer with optimized coil alignment and efficient power regulation.",
      skills: ["Wireless Power", "Mutual Induction", "Power Transfer"],
      colors: ["purple", "pink", "blue"],
      icon: Radio,
      bgColor: "from-purple-50 to-pink-50",
    },
  ];

  const getSkillColor = (color: string) => {
    switch (color) {
      case "blue": return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "green": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "yellow": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "red": return "bg-red-100 text-red-800 hover:bg-red-200";
      case "orange": return "bg-orange-100 text-orange-800 hover:bg-orange-200";
      case "purple": return "bg-purple-100 text-purple-800 hover:bg-purple-200";
      case "pink": return "bg-pink-100 text-pink-800 hover:bg-pink-200";
      default: return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12" data-testid="projects-title">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${project.bgColor} p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow`}
                data-testid={`project-item-${index}`}
              >
                <div className="flex items-center mb-4">
                  <IconComponent className="text-2xl text-navy mr-3" />
                  <h3 className="text-xl font-bold text-navy" data-testid={`project-title-${index}`}>
                    {project.title}
                  </h3>
                </div>
                <p className="text-gray-700 mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4" data-testid={`project-skills-${index}`}>
                  {project.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      className={getSkillColor(project.colors[skillIndex])}
                      data-testid={`project-skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="w-full h-48 bg-white/50 rounded-lg overflow-hidden shadow-md" data-testid={`project-image-${index}`}>
                  {index === 0 && (
                    <img 
                      src={evChargingSystem} 
                      alt="EV wireless charging system"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {index === 1 && (
                    <img 
                      src={batteryManagement} 
                      alt="Battery management system"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {index === 2 && (
                    <img 
                      src={gpsEmergency} 
                      alt="GPS emergency response system"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {index === 3 && (
                    <img 
                      src={dynamicCharging} 
                      alt="Dynamic wireless charging road"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
