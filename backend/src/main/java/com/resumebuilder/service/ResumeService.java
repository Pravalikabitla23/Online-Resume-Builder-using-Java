package com.resumebuilder.service;

import com.resumebuilder.model.Resume;
import com.resumebuilder.repository.ResumeRepository;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Optional;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final PdfGenerationService pdfGenerationService;

    public ResumeService(ResumeRepository resumeRepository, PdfGenerationService pdfGenerationService) {
        this.resumeRepository = resumeRepository;
        this.pdfGenerationService = pdfGenerationService;
    }

    public Resume saveResume(Resume resume) {
        return resumeRepository.save(resume);
    }

    public Optional<Resume> getResume(String id) {
        return resumeRepository.findById(id);
    }

    public java.util.List<Resume> getAllResumes(String userId) {
        return resumeRepository.findByUserId(userId);
    }

    public byte[] generatePdf(String id) throws IOException {
        Resume resume = resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found"));
        return pdfGenerationService.generatePdf(resume);
    }
}
