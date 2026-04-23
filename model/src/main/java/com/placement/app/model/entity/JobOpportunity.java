package com.placement.app.model.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_opportunities")
public class JobOpportunity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer jobID;

    private String companyName;
    
    private String role;
    
    private Float packageOffered; // 'package' is a reserved keyword in Java
    
    private LocalDateTime deadline;

    @Column(columnDefinition = "TEXT")
    private String eligibilityCriteria;

    private Float minCgpa;

    public JobOpportunity() {}

    public JobOpportunity(String companyName, String role, Float packageOffered, LocalDateTime deadline, String eligibilityCriteria, Float minCgpa) {
        this.companyName = companyName;
        this.role = role;
        this.packageOffered = packageOffered;
        this.deadline = deadline;
        this.eligibilityCriteria = eligibilityCriteria;
        this.minCgpa = minCgpa;
    }

    // UML Methods
    public void postJob() {}
    public void updateJob() {}
    public void removeJob() {}

    public Integer getJobID() { return jobID; }
    public void setJobID(Integer jobID) { this.jobID = jobID; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Float getPackageOffered() { return packageOffered; }
    public void setPackageOffered(Float packageOffered) { this.packageOffered = packageOffered; }

    public LocalDateTime getDeadline() { return deadline; }
    public void setDeadline(LocalDateTime deadline) { this.deadline = deadline; }

    public String getEligibilityCriteria() { return eligibilityCriteria; }
    public void setEligibilityCriteria(String eligibilityCriteria) { this.eligibilityCriteria = eligibilityCriteria; }

    public Float getMinCgpa() { return minCgpa; }
    public void setMinCgpa(Float minCgpa) { this.minCgpa = minCgpa; }
}
