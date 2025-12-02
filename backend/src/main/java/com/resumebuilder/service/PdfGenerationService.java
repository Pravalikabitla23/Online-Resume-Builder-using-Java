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

            String templateId = resume.getTemplateId() != null ? resume.getTemplateId() : "modern";

            if ("academic".equals(templateId)) {
                generateAcademicPdf(document, resume);
            } else if ("minimal".equals(templateId)) {
                generateMinimalPdf(document, resume);
            } else {
                generateModernPdf(document, resume);
            }

            document.close();
            return baos.toByteArray();
        }
    }

    private void generateModernPdf(Document document, Resume resume) throws DocumentException {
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

        addSections(document, resume, headerFont, normalFont);
    }

    private void generateAcademicPdf(Document document, Resume resume) throws DocumentException {
        // Fonts - Times New Roman for Academic
        Font titleFont = FontFactory.getFont(FontFactory.TIMES_BOLD, 20, Font.BOLD);
        Font headerFont = FontFactory.getFont(FontFactory.TIMES_BOLD, 14, Font.BOLD);
        Font normalFont = FontFactory.getFont(FontFactory.TIMES_ROMAN, 12, Font.NORMAL);

        // Header - Left Aligned
        Paragraph name = new Paragraph(resume.getFullName(), titleFont);
        name.setAlignment(Element.ALIGN_LEFT);
        document.add(name);

        Paragraph contact = new Paragraph(resume.getEmail() + "\n" + resume.getPhone(), normalFont);
        contact.setAlignment(Element.ALIGN_LEFT);
        contact.setSpacingAfter(20);
        document.add(contact);

        document.add(new com.lowagie.text.pdf.draw.LineSeparator());
        document.add(new Paragraph(" "));

        addSections(document, resume, headerFont, normalFont);
    }

    private void generateMinimalPdf(Document document, Resume resume) throws DocumentException {
        // Fonts - Courier or similar for Minimal/Tech
        Font titleFont = FontFactory.getFont(FontFactory.COURIER_BOLD, 18, Font.BOLD);
        Font headerFont = FontFactory.getFont(FontFactory.COURIER_BOLD, 12, Font.BOLD);
        Font normalFont = FontFactory.getFont(FontFactory.COURIER, 10, Font.NORMAL);

        // Header
        Paragraph name = new Paragraph(resume.getFullName().toUpperCase(), titleFont);
        name.setAlignment(Element.ALIGN_LEFT);
        document.add(name);

        Paragraph contact = new Paragraph(resume.getEmail() + "  " + resume.getPhone(), normalFont);
        contact.setAlignment(Element.ALIGN_LEFT);
        contact.setSpacingAfter(15);
        document.add(contact);

        addSections(document, resume, headerFont, normalFont);
    }

    private void addSections(Document document, Resume resume, Font headerFont, Font normalFont)
            throws DocumentException {
        // Summary
        if (resume.getSummary() != null && !resume.getSummary().isEmpty()) {
            document.add(new Paragraph("PROFESSIONAL SUMMARY", headerFont));
            document.add(new Paragraph(resume.getSummary(), normalFont));
            document.add(new Paragraph(" "));
        }

        // Experience
        if (resume.getExperience() != null && !resume.getExperience().isEmpty()) {
            document.add(new Paragraph("EXPERIENCE", headerFont));
            for (Resume.Experience exp : resume.getExperience()) {
                document.add(new Paragraph(exp.getRole() + " at " + exp.getCompany(),
                        FontFactory.getFont(headerFont.getFamilyname(), 12, Font.BOLD)));
                document.add(
                        new Paragraph(exp.getDuration(),
                                FontFactory.getFont(normalFont.getFamilyname(), 10, Font.ITALIC)));
                document.add(new Paragraph(exp.getDescription(), normalFont));
                document.add(new Paragraph(" "));
            }
        }

        // Education
        if (resume.getEducation() != null && !resume.getEducation().isEmpty()) {
            document.add(new Paragraph("EDUCATION", headerFont));
            for (Resume.Education edu : resume.getEducation()) {
                document.add(
                        new Paragraph(edu.getDegree(), FontFactory.getFont(headerFont.getFamilyname(), 12, Font.BOLD)));
                document.add(new Paragraph(edu.getInstitution() + " - " + edu.getYear(), normalFont));
                // CGPA support if I added it to model, but for now just standard fields
                document.add(new Paragraph(" "));
            }
        }

        // Skills
        if (resume.getSkills() != null && !resume.getSkills().isEmpty()) {
            document.add(new Paragraph("SKILLS", headerFont));
            com.lowagie.text.List list = new com.lowagie.text.List(com.lowagie.text.List.UNORDERED);
            for (String skill : resume.getSkills()) {
                list.add(new ListItem(skill, normalFont));
            }
            document.add(list);
        }
    }
}
