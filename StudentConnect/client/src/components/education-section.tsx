import { GraduationCap, Award } from "lucide-react";

export default function EducationSection() {
  const educationData = [
    {
      institution: "Jain College of Engineering",
      degree: "Bachelor's in Electronics and Communication Engineering",
      location: "Belgaum, Karnataka",
      period: "Sept 2024 - Present",
      score: "Current CGPA: 8.87",
      scoreType: "current",
      highlight: true,
    },
    {
      institution: "Maratha Mandal Polytechnic",
      degree: "Diploma in Electronics & Communication Engineering",
      location: "Belagavi",
      period: "Oct 2020 - May 2023",
      score: "CGPA: 9.45",
      scoreType: "excellent",
      highlight: false,
    },
    {
      institution: "KLS English Medium School",
      degree: "Pre-Primary, Primary and High School",
      location: "Belagavi",
      period: "Jun 2010 - Jul 2020",
      score: "SSLC Score: 83.5%",
      scoreType: "good",
      highlight: false,
    },
  ];

  return (
    <section id="education" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12" data-testid="education-title">
          <GraduationCap className="inline-block mr-3 mb-1" />
          Education
        </h2>
        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl shadow-lg ${
                edu.highlight
                  ? "bg-soft-gray border-l-4 border-tech-blue"
                  : "bg-white border-2 border-gray-100"
              }`}
              data-testid={`education-item-${index}`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-navy" data-testid={`education-institution-${index}`}>
                  {edu.institution}
                </h3>
                <span className="text-tech-blue font-semibold" data-testid={`education-period-${index}`}>
                  {edu.period}
                </span>
              </div>
              <p className="text-gray-600 mb-2" data-testid={`education-degree-${index}`}>
                {edu.degree}
              </p>
              <p className="text-gray-600 mb-2" data-testid={`education-location-${index}`}>
                {edu.location}
              </p>
              <div className={`px-4 py-2 rounded-lg inline-flex items-center ${
                edu.scoreType === "current"
                  ? "bg-green-100 text-green-800"
                  : edu.scoreType === "excellent"
                  ? "bg-green-100 text-green-800"
                  : "bg-blue-100 text-blue-800"
              }`} data-testid={`education-score-${index}`}>
                <Award className="w-4 h-4 mr-2" />
                <strong>{edu.score}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
