package com.placement.app.model.service;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.entity.Application;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

public interface StudentService {
    List<JobDto> getAllAvailableJobs();
    Application applyForJob(Integer studentId, Integer jobId, Float cgpa, String branch, MultipartFile resumeFile) throws IOException;
    List<ApplicationDto> getMyApplications(Integer studentId);
    List<FeedbackDto> getMyInterviewFeedbacks(Integer studentId);
}
