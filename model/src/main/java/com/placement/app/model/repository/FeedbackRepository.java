package com.placement.app.model.repository;

import com.placement.app.model.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Integer> {
    // List<Feedback> findByInterviewId(Integer interviewId);
}
