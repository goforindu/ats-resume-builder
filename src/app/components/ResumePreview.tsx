"use client";

import { Card } from "@/components/ui/card";

interface Education {
  degree: string;
  college: string;
  year: string;
}

interface Experience {
  title: string;
  company: string;
  years: string;
  description: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  summary: string; // Added professional summary
  education: Education[];
  experience: Experience[];
  skills: string[];
}

interface ResumePreviewProps {
  data: FormData;
}

export default function ResumePreview({ data }: ResumePreviewProps) {
  return (
    <div className="flex flex-col gap-6 ">
      <Card className="flex flex-col gap-6 p-6">
        {/* Header */}
        <Card className="p-6 bg-gray-50">
          <h1 className="text-3xl font-bold">{data.name || "Your Name"}</h1>
          <p className="text-gray-700">
            {data.email || "email@example.com"} | {data.phone || "123-456-7890"}
          </p>
        </Card>

        {/* Professional Summary */}
        {data.summary && (
          <Card className="p-6 bg-gray-50">
            <h2 className="text-2xl font-semibold mb-3">
              Professional Summary
            </h2>
            <p className="text-gray-700">{data.summary}</p>
          </Card>
        )}

        {/* Education */}
        <Card className="p-6 bg-gray-50">
          <h2 className="text-2xl font-semibold mb-3">Education</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="mb-2">
              <p className="font-semibold">{edu.degree || "Degree"}</p>
              <p className="text-gray-700">
                {edu.college || "College Name"} | {edu.year || "Year"}
              </p>
            </div>
          ))}
        </Card>

        {/* Experience */}
        <Card className="p-6 bg-gray-50">
          <h2 className="text-2xl font-semibold mb-3">Experience</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-3">
              <p className="font-semibold">
                {exp.title || "Job Title"} @ {exp.company || "Company"}
              </p>
              <p className="text-gray-700">{exp.years || "Years Worked"}</p>
              <p className="text-gray-700">
                {exp.description || "Job description..."}
              </p>
            </div>
          ))}
        </Card>

        {/* Skills */}
        {data.skills.length > 0 && (
          <Card className="p-6 bg-gray-50">
            <h2 className="text-2xl font-semibold mb-3">Professional Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        )}
      </Card>
    </div>
  );
}
