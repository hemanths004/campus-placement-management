package com.placement.app.model.strategy;

import com.placement.app.model.entity.JobOpportunity;

/**
 * STRATEGY PATTERN (Behavioral Design Pattern)
 * 
 * Problem: The eligibility check logic (CGPA check) was hardcoded
 *          inside StudentServiceImpl. If we want to change HOW we
 *          check eligibility, we'd have to modify the service.
 * 
 * Solution: Define a common interface. Create different classes
 *           that implement it differently. Swap them without
 *           changing the service code.
 * 
 * This is the INTERFACE — it defines WHAT to do, not HOW.
 */
public interface EligibilityStrategy {

    // Returns true if the student is eligible for the job
    boolean isEligible(JobOpportunity job, Float cgpa, String branch);

    // Returns a message explaining why the student is not eligible
    String getIneligibilityReason(JobOpportunity job, Float cgpa, String branch);
}
