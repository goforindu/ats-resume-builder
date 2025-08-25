"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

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

interface MyDocumentProps {
  data: FormData;
}

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 12, fontFamily: "Helvetica", lineHeight: 1.6 },
  header: { marginBottom: 20 },
  name: { fontSize: 24, fontWeight: "bold" },
  contact: { fontSize: 11, color: "#555", marginTop: 4 },
  section: { marginBottom: 18 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    paddingBottom: 2,
  },
  text: { marginBottom: 4, color: "#333" },
  eduExpItem: { marginBottom: 6 },
  eduExpTitle: { fontWeight: "bold", fontSize: 12 },
  eduExpSub: { fontSize: 11, color: "#555" },
  bulletContainer: { marginTop: 2, marginLeft: 6 },
  bulletText: { fontSize: 11, marginBottom: 2 },
  skillContainer: { flexDirection: "row", flexWrap: "wrap", marginTop: 6 },
  skill: {
    marginRight: 6,
    marginBottom: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    backgroundColor: "#E0F0FF",
    borderRadius: 4,
    fontSize: 11,
  },
});

export const MyDocument = ({ data }: MyDocumentProps) => (
  <Document>
    <Page size="A4" style={styles.page} wrap>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.contact}>
          {data.email} | {data.phone}
        </Text>
      </View>

      {/* Professional Summary */}
      {data.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.text}>{data.summary}</Text>
        </View>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={styles.eduExpItem}>
              <Text style={styles.eduExpTitle}>{edu.degree}</Text>
              <Text style={styles.eduExpSub}>
                {edu.college} | {edu.year}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={styles.eduExpItem}>
              <Text style={styles.eduExpTitle}>
                {exp.title} @ {exp.company} ({exp.years})
              </Text>
              <View style={styles.bulletContainer}>
                {exp.description.split("\n").map((line, idx) => (
                  <Text key={idx} style={styles.bulletText}>
                    • {line}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.skillContainer}>
            {data.skills.map((skill, i) => (
              <Text key={i} style={styles.skill}>
                {skill}
              </Text>
            ))}
          </View>
        </View>
      )}
    </Page>
  </Document>
);
