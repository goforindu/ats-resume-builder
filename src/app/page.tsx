"use client";
import dynamic from "next/dynamic";

// Dynamically import PDFDownloadLink to disable SSR
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

import { useEffect, useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";

import { MyDocument } from "./utils/pdfGenerator";
import { Button } from "@/components/ui/button";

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

export default function BuilderPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    summary: "",
    education: [{ degree: "", college: "", year: "" }],
    experience: [{ title: "", company: "", years: "", description: "" }],
    skills: [],
  });
  useEffect(() => {
    const savedData = localStorage.getItem("resumeData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // Update state and localStorage
  const handleFormChange = (data: FormData) => {
    setFormData(data);
    localStorage.setItem("resumeData", JSON.stringify(data));
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mt-4 text-end">
        <PDFDownloadLink
          document={<MyDocument data={formData} />}
          fileName="resume.pdf"
        >
          {({ loading }) => (
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
              {loading ? "Loading PDF..." : "Download PDF"}
            </button>
          )}
        </PDFDownloadLink>
      </div>

      <div className="max-w-6xl mx-auto p-4 flex flex-col md:flex-row gap-4">
        <div className="md:w-1/2">
          <ResumeForm onChange={handleFormChange} />
        </div>
        <div className="md:w-1/2">
          <ResumePreview data={formData} />
        </div>
      </div>
    </div>
  );
}
