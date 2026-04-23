package com.placement.app.model.repository;

import com.placement.app.model.entity.JobOpportunity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobOpportunityRepository extends JpaRepository<JobOpportunity, Integer> {
}
