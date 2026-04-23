package com.placement.app.model.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer applicationID;

    private LocalDateTime appliedDate;
    
    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "jobID")
    private JobOpportunity job;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "studentID")
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interviewID")
    private Interview interview; // Application 1 to 0..1 Interview

    @PrePersist
    protected void onCreate() {
        if (appliedDate == null) {
            appliedDate = LocalDateTime.now();
        }
        if (status == null) {
            status = "APPLIED";
        }
    }

    public Application() {}

    public Application(JobOpportunity job, Student student, String status) {
        this.job = job;
        this.student = student;
        this.status = status;
    }

    // UML Methods
    public void apply() {}
    public void updateStatus() {}
    public void trackStatus() {}

    public Integer getApplicationID() { return applicationID; }
    public void setApplicationID(Integer applicationID) { this.applicationID = applicationID; }

    public JobOpportunity getJob() { return job; }
    public void setJob(JobOpportunity job) { this.job = job; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDateTime appliedDate) { this.appliedDate = appliedDate; }
}
