"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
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
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
}

interface ResumeFormProps {
  onChange: (data: FormData) => void;
}

export default function ResumeForm({ onChange }: ResumeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    summary: "",
    education: [{ degree: "", college: "", year: "" }],
    experience: [{ title: "", company: "", years: "", description: "" }],
    skills: [""],
  });

  // Load initial data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("resumeData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData(parsedData);
      onChange(parsedData);
    }
  }, []);

  // Helper to update state + localStorage + parent
  const updateFormData = (newData: FormData) => {
    setFormData(newData);
    localStorage.setItem("resumeData", JSON.stringify(newData));
    onChange(newData);
  };

  // Basic Info
  const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateFormData({ ...formData, [name]: value });
  };

  // Professional Summary
  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateFormData({ ...formData, summary: e.target.value });
  };

  // Education
  const handleEducationChange = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    updateFormData({ ...formData, education: newEducation });
  };
  const addEducation = () =>
    updateFormData({
      ...formData,
      education: [...formData.education, { degree: "", college: "", year: "" }],
    });

  const removeEducation = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };
  // Experience
  const handleExperienceChange = (
    index: number,
    field: keyof Experience,
    value: string
  ) => {
    const newExperience = [...formData.experience];
    newExperience[index][field] = value;
    updateFormData({ ...formData, experience: newExperience });
  };
  const addExperience = () =>
    updateFormData({
      ...formData,
      experience: [
        ...formData.experience,
        { title: "", company: "", years: "", description: "" },
      ],
    });
  const removeExperience = (index: number) =>
    updateFormData({
      ...formData,
      experience: formData.experience.filter((_, i) => i !== index),
    });

  // Skills
  const handleSkillChange = (index: number, value: string) => {
    const newSkills = [...formData.skills];
    newSkills[index] = value;
    updateFormData({ ...formData, skills: newSkills });
  };
  const addSkill = () =>
    updateFormData({ ...formData, skills: [...formData.skills, ""] });
  const removeSkill = (index: number) =>
    updateFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });

  return (
    <div className="flex flex-col gap-6">
      {/* Basic Info */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Basic Information</h2>
        <div className="flex flex-col gap-4">
          <Input
            placeholder="Full Name"
            name="name"
            value={formData.name}
            onChange={handleBasicChange}
          />
          <Input
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleBasicChange}
          />
          <Input
            placeholder="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleBasicChange}
          />
        </div>
      </Card>

      {/* Professional Summary */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Professional Summary</h2>
        <Textarea
          placeholder="Write a brief professional summary..."
          value={formData.summary}
          onChange={handleSummaryChange}
          className="resize-none"
        />
      </Card>

      {/* Education */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Education</h2>
        <div className="flex flex-col gap-4">
          {formData.education.map((edu, index) => (
            <div key={index} className="flex flex-col gap-3">
              <Input
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) =>
                  handleEducationChange(index, "degree", e.target.value)
                }
              />
              <Input
                placeholder="College"
                value={edu.college}
                onChange={(e) =>
                  handleEducationChange(index, "college", e.target.value)
                }
              />
              <Input
                placeholder="Year"
                value={edu.year}
                onChange={(e) =>
                  handleEducationChange(index, "year", e.target.value)
                }
              />
              {formData.education.length > 1 && (
                <Button
                  variant="destructive"
                  onClick={() => removeEducation(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button variant="secondary" onClick={addEducation}>
            + Add Education
          </Button>
        </div>
      </Card>

      {/* Experience */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Experience</h2>
        <div className="flex flex-col gap-4">
          {formData.experience.map((exp, index) => (
            <div key={index} className="flex flex-col gap-3">
              <Input
                placeholder="Job Title"
                value={exp.title}
                onChange={(e) =>
                  handleExperienceChange(index, "title", e.target.value)
                }
              />
              <Input
                placeholder="Company"
                value={exp.company}
                onChange={(e) =>
                  handleExperienceChange(index, "company", e.target.value)
                }
              />
              <Input
                placeholder="Years"
                value={exp.years}
                onChange={(e) =>
                  handleExperienceChange(index, "years", e.target.value)
                }
              />
              <Textarea
                placeholder="Description"
                value={exp.description}
                onChange={(e) =>
                  handleExperienceChange(index, "description", e.target.value)
                }
              />
              {formData.experience.length > 1 && (
                <Button
                  variant="destructive"
                  onClick={() => removeExperience(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button variant="secondary" onClick={addExperience}>
            + Add Experience
          </Button>
        </div>
      </Card>

      {/* Skills */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Professional Skills</h2>
        <div className="flex flex-col gap-4">
          {formData.skills.map((skill, index) => (
            <div key={index} className="flex gap-3 items-center">
              <Input
                placeholder="Skill"
                value={skill}
                onChange={(e) => handleSkillChange(index, e.target.value)}
              />
              {formData.skills.length > 1 && (
                <Button
                  variant="destructive"
                  onClick={() => removeSkill(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button variant="secondary" onClick={addSkill}>
            + Add Skill
          </Button>
        </div>
      </Card>
    </div>
  );
}
