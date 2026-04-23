package com.placement.app.model.service;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.dto.PlacementReportDto;
import com.placement.app.model.entity.Application;
import com.placement.app.model.entity.Feedback;
import com.placement.app.model.entity.JobOpportunity;

import java.util.List;

public interface InchargeService {
    JobOpportunity postJob(JobDto jobDto);
    void deleteJob(Integer jobId);
    List<JobDto> getAllJobs();
    List<ApplicationDto> getAllApplications();
    Application updateApplicationStatus(Integer applicationId, String status);
    PlacementReportDto generatePlacementReport();
    Feedback provideFeedback(FeedbackDto dto);
    List<FeedbackDto> getAllCompanyFeedbacks();
}
