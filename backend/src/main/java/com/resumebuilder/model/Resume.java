package com.resumebuilder.model;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "resumes")
public class Resume {
    @Id
    private String id;
    private String userId; // Link to User

    @NotBlank(message = "Full Name is required")
    @Size(min = 3, max = 80, message = "Full Name must be between 3 and 80 characters")
    @Pattern(regexp = "^[a-zA-Z\\s.-]+$", message = "Full Name can only contain letters, spaces, dots, and hyphens")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9\\s-]{10,15}$", message = "Phone number must be 10-15 digits")
    private String phone;

    @Size(min = 50, max = 400, message = "Summary must be between 50 and 400 characters")
    private String summary;

    private String templateId; // To store which template was used
    private String profileImage; // Base64 string or URL

    public String getProfileImage() {
        return profileImage;
    }

    public void setProfileImage(String profileImage) {
        this.profileImage = profileImage;
    }

    @NotEmpty(message = "At least one education entry is required")
    @Valid
    private List<Education> education;

    @Valid
    private List<Experience> experience;

    @NotEmpty(message = "At least 3 skills are required")
    @Size(min = 3, max = 20, message = "Please list between 3 and 20 skills")
    private List<String> skills;

    private List<Project> projects;

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getTemplateId() {
        return templateId;
    }

    public void setTemplateId(String templateId) {
        this.templateId = templateId;
    }

    public List<Education> getEducation() {
        return education;
    }

    public void setEducation(List<Education> education) {
        this.education = education;
    }

    public List<Experience> getExperience() {
        return experience;
    }

    public void setExperience(List<Experience> experience) {
        this.experience = experience;
    }

    public List<String> getSkills() {
        return skills;
    }

    public void setSkills(List<String> skills) {
        this.skills = skills;
    }

    public List<Project> getProjects() {
        return projects;
    }

    public void setProjects(List<Project> projects) {
        this.projects = projects;
    }

    public static class Education {
        @NotBlank(message = "Institution is required")
        @Size(min = 2, max = 120, message = "Institution name must be between 2 and 120 characters")
        private String institution;

        @NotBlank(message = "Degree is required")
        @Size(min = 2, max = 100, message = "Degree must be between 2 and 100 characters")
        private String degree;

        @NotBlank(message = "Year is required")
        private String year;

        private String cgpa;

        public String getCgpa() {
            return cgpa;
        }

        public void setCgpa(String cgpa) {
            this.cgpa = cgpa;
        }

        // Getters and Setters
        public String getInstitution() {
            return institution;
        }

        public void setInstitution(String institution) {
            this.institution = institution;
        }

        public String getDegree() {
            return degree;
        }

        public void setDegree(String degree) {
            this.degree = degree;
        }

        public String getYear() {
            return year;
        }

        public void setYear(String year) {
            this.year = year;
        }
    }

    public static class Experience {
        @NotBlank(message = "Company is required")
        @Size(min = 2, max = 120, message = "Company name must be between 2 and 120 characters")
        private String company;

        @NotBlank(message = "Role is required")
        @Size(min = 2, max = 100, message = "Role must be between 2 and 100 characters")
        private String role;

        @NotBlank(message = "Duration is required")
        private String duration;

        @NotBlank(message = "Description is required")
        @Size(min = 10, max = 500, message = "Description must be between 10 and 500 characters")
        private String description;

        // Getters and Setters
        public String getCompany() {
            return company;
        }

        public void setCompany(String company) {
            this.company = company;
        }

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public String getDuration() {
            return duration;
        }

        public void setDuration(String duration) {
            this.duration = duration;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }
    }

    public static class Project {
        @NotBlank(message = "Project name is required")
        private String name;
        private String description;
        private String techStack;

        // Getters and Setters
        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }

        public String getTechStack() {
            return techStack;
        }

        public void setTechStack(String techStack) {
            this.techStack = techStack;
        }
    }
}
