import { BookOpen } from "lucide-react";

export default function CoursesSection() {
  const courses = [
    {
      title: "Hardware Modelling using Verilog",
      institution: "IIT Kharagpur",
      color: "blue",
    },
    {
      title: "Digital IC Design",
      institution: "IIT Madras",
      color: "green",
    },
    {
      title: "Cyber Security Risks",
      institution: "Infosys Springboard",
      color: "red",
    },
    {
      title: "Python Programming",
      institution: "Zeel Code Labs Pvt Ltd",
      color: "purple",
    },
    {
      title: "Web Development",
      institution: "SoftMusk Info Pvt Ltd",
      color: "yellow",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return { bg: "bg-blue-50", border: "border-blue-500" };
      case "green":
        return { bg: "bg-green-50", border: "border-green-500" };
      case "red":
        return { bg: "bg-red-50", border: "border-red-500" };
      case "purple":
        return { bg: "bg-purple-50", border: "border-purple-500" };
      case "yellow":
        return { bg: "bg-yellow-50", border: "border-yellow-500" };
      default:
        return { bg: "bg-gray-50", border: "border-gray-500" };
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12" data-testid="courses-title">
          <BookOpen className="inline-block mr-3 mb-1" />
          Courses & Certifications
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const colors = getColorClasses(course.color);
            return (
              <div
                key={index}
                className={`${colors.bg} p-6 rounded-xl border-l-4 ${colors.border} hover:shadow-lg transition-shadow`}
                data-testid={`course-item-${index}`}
              >
                <h3 className="font-bold text-navy mb-2" data-testid={`course-title-${index}`}>
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm" data-testid={`course-institution-${index}`}>
                  {course.institution}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
