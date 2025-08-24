import { Code, Monitor, Cpu, CircuitBoard, Microchip } from "lucide-react";

export default function SkillsSection() {
  const programmingSkills = [
    { name: "Verilog Programming", color: "tech-blue" },
    { name: "VHDL, HDL", color: "tech-blue" },
    { name: "PCB Designing", color: "green-500" },
    { name: "IIoT", color: "green-500" },
    { name: "C Programming", color: "purple-500" },
    { name: "Python", color: "purple-500" },
  ];

  const softwareSkills = [
    { name: "MATLAB", color: "orange-500" },
    { name: "Xilinx Vivado", color: "orange-500" },
    { name: "Cadence Virtuoso", color: "red-500" },
    { name: "Keil", color: "red-500" },
    { name: "Arduino IDE", color: "blue-500" },
  ];

  const specializations = [
    {
      title: "Embedded Systems",
      description: "Microcontroller programming and system design",
      icon: Cpu,
      color: "blue-300",
    },
    {
      title: "PCB Fabrication Design",
      description: "Circuit board layout and manufacturing",
      icon: CircuitBoard,
      color: "green-300",
    },
    {
      title: "VLSI ASIC",
      description: "Very Large Scale Integration design",
      icon: Microchip,
      color: "purple-300",
    },
  ];

  const getColorClass = (color: string) => {
    switch (color) {
      case "tech-blue": return "bg-tech-blue";
      case "green-500": return "bg-green-500";
      case "purple-500": return "bg-purple-500";
      case "orange-500": return "bg-orange-500";
      case "red-500": return "bg-red-500";
      case "blue-500": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const getTextColor = (color: string) => {
    switch (color) {
      case "blue-300": return "text-blue-300";
      case "green-300": return "text-green-300";
      case "purple-300": return "text-purple-300";
      default: return "text-gray-300";
    }
  };

  return (
    <section id="skills" className="py-16 bg-soft-gray">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12" data-testid="skills-title">
          Technical Skills & Software
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Programming & Technical Skills */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-navy mb-6 flex items-center" data-testid="programming-skills-title">
              <Code className="mr-3 text-tech-blue" />
              Programming & Technical Skills
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {programmingSkills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-3" data-testid={`programming-skill-${index}`}>
                  <div className={`w-4 h-4 ${getColorClass(skill.color)} rounded-full`}></div>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Software Proficiency */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-navy mb-6 flex items-center" data-testid="software-skills-title">
              <Monitor className="mr-3 text-tech-blue" />
              Software Proficiency
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {softwareSkills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-3" data-testid={`software-skill-${index}`}>
                  <div className={`w-4 h-4 ${getColorClass(skill.color)} rounded-full`}></div>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specialization Areas */}
        <div className="mt-12 bg-gradient-to-r from-navy to-gray-800 text-white p-8 rounded-xl">
          <h3 className="text-xl font-bold mb-6 text-center" data-testid="specializations-title">
            Core Specializations
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {specializations.map((spec, index) => {
              const IconComponent = spec.icon;
              return (
                <div key={index} className="bg-white bg-opacity-10 p-6 rounded-lg" data-testid={`specialization-${index}`}>
                  <IconComponent className={`text-3xl mb-4 mx-auto ${getTextColor(spec.color)}`} />
                  <h4 className="font-bold mb-2" data-testid={`specialization-title-${index}`}>
                    {spec.title}
                  </h4>
                  <p className="text-sm text-gray-300" data-testid={`specialization-description-${index}`}>
                    {spec.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
