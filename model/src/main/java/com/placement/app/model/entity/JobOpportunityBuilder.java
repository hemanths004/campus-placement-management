package com.placement.app.model.entity;

import java.time.LocalDateTime;

/**
 * BUILDER PATTERN (Creational Design Pattern)
 * 
 * Problem: JobOpportunity has 6 fields. Using a constructor with 6 parameters
 *          is confusing — you can't tell which value is for which field.
 * 
 * Solution: Builder lets you set each field by name, one at a time,
 *           making the code readable. Then call build() to get the object.
 * 
 * Example:
 *   new JobOpportunityBuilder()
 *       .setCompanyName("Google")
 *       .setRole("SDE")
 *       .setMinCgpa(8.0f)
 *       .build();
 */
public class JobOpportunityBuilder {

    private String companyName;
    private String role;
    private Float packageOffered;
    private LocalDateTime deadline;
    private String eligibilityCriteria;
    private Float minCgpa;

    // Each setter returns 'this' so you can chain calls
    public JobOpportunityBuilder setCompanyName(String companyName) {
        this.companyName = companyName;
        return this;
    }

    public JobOpportunityBuilder setRole(String role) {
        this.role = role;
        return this;
    }

    public JobOpportunityBuilder setPackageOffered(Float packageOffered) {
        this.packageOffered = packageOffered;
        return this;
    }

    public JobOpportunityBuilder setDeadline(LocalDateTime deadline) {
        this.deadline = deadline;
        return this;
    }

    public JobOpportunityBuilder setEligibilityCriteria(String eligibilityCriteria) {
        this.eligibilityCriteria = eligibilityCriteria;
        return this;
    }

    public JobOpportunityBuilder setMinCgpa(Float minCgpa) {
        this.minCgpa = minCgpa;
        return this;
    }

    // Final step — creates the actual JobOpportunity object
    public JobOpportunity build() {
        return new JobOpportunity(companyName, role, packageOffered, deadline, eligibilityCriteria, minCgpa);
    }
}
