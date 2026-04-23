package com.placement.app.model.strategy;

import com.placement.app.model.entity.JobOpportunity;

/**
 * CONCRETE STRATEGY — checks if student's CGPA meets the job's minimum.
 * 
 * This is ONE way to check eligibility. We could create other strategies
 * like BranchEligibilityStrategy, ExperienceEligibilityStrategy, etc.
 * without changing any existing code. That's the power of Strategy Pattern.
 */
public class CgpaEligibilityStrategy implements EligibilityStrategy {

    @Override
    public boolean isEligible(JobOpportunity job, Float cgpa, String branch) {
        // If the job has no CGPA requirement, everyone is eligible
        if (job.getMinCgpa() == null) {
            return true;
        }
        // Simply check: is student's CGPA >= job's minimum CGPA?
        return cgpa >= job.getMinCgpa();
    }

    @Override
    public String getIneligibilityReason(JobOpportunity job, Float cgpa, String branch) {
        if (!isEligible(job, cgpa, branch)) {
            return "Your CGPA (" + cgpa + ") is below the required minimum of " + job.getMinCgpa();
        }
        return null; // null means eligible, no reason needed
    }
}
