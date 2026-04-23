package com.placement.app.model.repository;

import com.placement.app.model.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Integer> {
    List<Application> findByStudent_UserID(Integer studentId);
    List<Application> findByJob_JobID(Integer jobId);
    long countByStatus(String status);
}
