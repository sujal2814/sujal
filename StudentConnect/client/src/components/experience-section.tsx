import { Briefcase, Plane, Cpu, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import militaryAircraft from "@assets/generated_images/Military_aircraft_avionics_systems_aba37700.png";
import iotCircuitBoard from "@assets/generated_images/IoT_circuit_board_development_c35cb8d8.png";
import webDevelopment from "@assets/generated_images/Web_development_workspace_8f455637.png";

export default function ExperienceSection() {
  const experiences = [
    {
      company: "Defense Research & Development Organization (DRDO)",
      position: "Intern - Aeronautical Development Establishment (ADE)",
      period: "Aug 2025 - Jan 2026",
      location: "Ministry of Defence, India",
      description: "Working under the IATS (Integration Avionics Testing Systems) division in aerospace crafts, including Unmanned Aerial Vehicles (UAVs), flights and missile systems. Focusing on integration, validation and performance testing of avionics and mission critical systems.",
      skills: ["Aerospace Systems", "UAV Technology", "Avionics Testing", "System Integration"],
      icon: Plane,
      color: "blue",
      imageAlt: "Military aircraft systems",
    },
    {
      company: "Zeel Code Labs Pvt Ltd",
      position: "IoT Intern",
      period: "Feb 2023 - Jun 2023",
      location: "",
      description: "Successfully completed a 640-hour internship, demonstrating strong determination, initiative, and competence in assigned tasks. Recognized for reliability, trustworthiness, and a positive attitude towards challenges, with strong leadership and team collaboration skills.",
      skills: ["IoT Development", "Team Leadership", "640 Hours"],
      icon: Cpu,
      color: "green",
      imageAlt: "IoT circuit board development",
    },
    {
      company: "SoftMusk Info Pvt Ltd",
      position: "Web Development Intern",
      period: "April 2022 - May 2022",
      location: "",
      description: "Gained hands-on experience in web development technologies and modern development practices.",
      skills: ["Web Development", "Frontend"],
      icon: Globe,
      color: "purple",
      imageAlt: "Web development",
    },
  ];

  return (
    <section id="experience" className="py-16 bg-soft-gray">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12" data-testid="experience-title">
          <Briefcase className="inline-block mr-3 mb-1" />
          Professional Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const IconComponent = exp.icon;
            return (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-lg ${
                  index === 0 ? "border-l-4 border-tech-blue" : ""
                }`}
                data-testid={`experience-item-${index}`}
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <h3 className="text-xl font-bold text-navy mb-2" data-testid={`experience-company-${index}`}>
                      {exp.company}
                    </h3>
                    <h4 className="text-lg font-semibold text-tech-blue mb-2" data-testid={`experience-position-${index}`}>
                      {exp.position}
                    </h4>
                    <p className="text-gray-600 mb-4" data-testid={`experience-period-${index}`}>
                      {exp.period} {exp.location && `| ${exp.location}`}
                    </p>
                    <p className="text-gray-700 mb-4" data-testid={`experience-description-${index}`}>
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2" data-testid={`experience-skills-${index}`}>
                      {exp.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          className={`${
                            exp.color === "blue"
                              ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
                              : exp.color === "green"
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-purple-100 text-purple-800 hover:bg-purple-200"
                          }`}
                          data-testid={`experience-skill-${index}-${skillIndex}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-center items-center">
                    <div className="w-full h-48 rounded-lg overflow-hidden shadow-lg" data-testid={`experience-image-${index}`}>
                      {index === 0 && (
                        <img 
                          src={militaryAircraft} 
                          alt="Military aircraft avionics systems"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {index === 1 && (
                        <img 
                          src={iotCircuitBoard} 
                          alt="IoT circuit board development"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {index === 2 && (
                        <img 
                          src={webDevelopment} 
                          alt="Web development workspace"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
