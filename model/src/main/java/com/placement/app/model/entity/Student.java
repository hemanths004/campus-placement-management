package com.placement.app.model.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.OneToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;
import jakarta.persistence.PrimaryKeyJoinColumn;

@Entity
@Table(name = "students")
@PrimaryKeyJoinColumn(name = "user_id")
public class Student extends User {

    private String branch;
    private Float cgpa;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resume_id")
    private Document resume; // Retaining for application functionality

    public Student() {}

    public Student(String name, String email, String password, Role role, String branch, Float cgpa) {
        super(name, email, password, role);
        this.branch = branch;
        this.cgpa = cgpa;
    }

    // UML Methods definitions
    public void viewJobOpportunities() {}
    public void applyForJob() {}
    public void trackApplicationStatus() {}
    public void viewFeedback() {}
    public void accessPreparationResources() {}

    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch; }

    public Float getCgpa() { return cgpa; }
    public void setCgpa(Float cgpa) { this.cgpa = cgpa; }

    public Document getResume() { return resume; }
    public void setResume(Document resume) { this.resume = resume; }
}
