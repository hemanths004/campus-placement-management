package com.placement.app.model.dto;

import java.time.LocalDateTime;

public class JobDto {
    private Integer jobID;
    private String companyName;
    private String role;
    private Float packageOffered;
    private LocalDateTime deadline;
    private String eligibilityCriteria;
    private Float minCgpa;
    
    // getters and setters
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
