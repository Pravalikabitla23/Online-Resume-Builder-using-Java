package com.resumebuilder.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import com.resumebuilder.model.Resume;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

@Service
public class PdfGenerationService {

    public byte[] generatePdf(Resume resume) throws IOException {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, baos);
            document.open();

            // Fonts
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 24, Font.BOLD);
            Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14, Font.BOLD);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 12, Font.NORMAL);

            // Header
            Paragraph name = new Paragraph(resume.getFullName(), titleFont);
            name.setAlignment(Element.ALIGN_CENTER);
            document.add(name);

            Paragraph contact = new Paragraph(resume.getEmail() + " | " + resume.getPhone(), normalFont);
            contact.setAlignment(Element.ALIGN_CENTER);
            contact.setSpacingAfter(20);
            document.add(contact);

            // Summary
            if (resume.getSummary() != null && !resume.getSummary().isEmpty()) {
                document.add(new Paragraph("Professional Summary", headerFont));
                document.add(new Paragraph(resume.getSummary(), normalFont));
                document.add(new Paragraph(" "));
            }

            // Experience
            if (resume.getExperience() != null && !resume.getExperience().isEmpty()) {
                document.add(new Paragraph("Experience", headerFont));
                for (Resume.Experience exp : resume.getExperience()) {
                    document.add(new Paragraph(exp.getRole() + " at " + exp.getCompany(),
                            FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12)));
                    document.add(
                            new Paragraph(exp.getDuration(), FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 10)));
                    document.add(new Paragraph(exp.getDescription(), normalFont));
                    document.add(new Paragraph(" "));
                }
            }

            // Education
            if (resume.getEducation() != null && !resume.getEducation().isEmpty()) {
                document.add(new Paragraph("Education", headerFont));
                for (Resume.Education edu : resume.getEducation()) {
                    document.add(new Paragraph(edu.getDegree(), FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12)));
                    document.add(new Paragraph(edu.getInstitution() + " - " + edu.getYear(), normalFont));
                    document.add(new Paragraph(" "));
                }
            }

            // Skills
            if (resume.getSkills() != null && !resume.getSkills().isEmpty()) {
                document.add(new Paragraph("Skills", headerFont));
                com.lowagie.text.List list = new com.lowagie.text.List(com.lowagie.text.List.UNORDERED);
                for (String skill : resume.getSkills()) {
                    list.add(new ListItem(skill, normalFont));
                }
                document.add(list);
            }

            document.close();
            return baos.toByteArray();
        }
    }
}
