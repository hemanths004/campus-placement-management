package com.placement.app.model.dto;

import java.time.LocalDateTime;

public class ApplicationDto {
    private Integer applicationID;
    private Integer jobId;
    private String jobCompanyName;
    private String jobRole;
    private Integer studentId;
    private String studentName;
    private String studentEmail;
    private String studentBranch;
    private Float studentCgpa;
    private Long resumeId;
    private String status;
    private LocalDateTime appliedDate;

    // getters and setters
    public Integer getApplicationID() { return applicationID; }
    public void setApplicationID(Integer applicationID) { this.applicationID = applicationID; }
    public Integer getJobId() { return jobId; }
    public void setJobId(Integer jobId) { this.jobId = jobId; }
    public String getJobCompanyName() { return jobCompanyName; }
    public void setJobCompanyName(String jobCompanyName) { this.jobCompanyName = jobCompanyName; }
    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }
    public Integer getStudentId() { return studentId; }
    public void setStudentId(Integer studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getStudentEmail() { return studentEmail; }
    public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }
    public String getStudentBranch() { return studentBranch; }
    public void setStudentBranch(String studentBranch) { this.studentBranch = studentBranch; }
    public Float getStudentCgpa() { return studentCgpa; }
    public void setStudentCgpa(Float studentCgpa) { this.studentCgpa = studentCgpa; }
    public Long getResumeId() { return resumeId; }
    public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDateTime appliedDate) { this.appliedDate = appliedDate; }
}
