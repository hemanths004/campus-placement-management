package com.placement.app.model.service;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.entity.Application;
import com.placement.app.model.entity.JobOpportunity;
import com.placement.app.model.entity.User;
import com.placement.app.model.entity.Document;
import com.placement.app.model.entity.Student;
import com.placement.app.model.repository.*;
import com.placement.app.model.strategy.CgpaEligibilityStrategy;
import com.placement.app.model.strategy.EligibilityStrategy;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final JobOpportunityRepository jobOpportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final DocumentService documentService;
    private final FeedbackRepository feedbackRepository;
    private final InterviewRepository interviewRepository;

    // STRATEGY PATTERN: We store the strategy as a field.
    // Currently using CgpaEligibilityStrategy.
    // If we want to change HOW eligibility is checked, we just swap this line.
    private final EligibilityStrategy eligibilityStrategy;

    public StudentServiceImpl(JobOpportunityRepository jobOpportunityRepository,
                              ApplicationRepository applicationRepository,
                              UserRepository userRepository,
                              StudentRepository studentRepository,
                              DocumentService documentService,
                              FeedbackRepository feedbackRepository,
                              InterviewRepository interviewRepository) {
        this.jobOpportunityRepository = jobOpportunityRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.documentService = documentService;
        this.feedbackRepository = feedbackRepository;
        this.interviewRepository = interviewRepository;

        // Strategy Pattern: pick which strategy to use
        this.eligibilityStrategy = new CgpaEligibilityStrategy();
    }

    public List<JobDto> getAllAvailableJobs() {
        return jobOpportunityRepository.findAll().stream().map(job -> {
            JobDto dto = new JobDto();
            dto.setJobID(job.getJobID());
            dto.setCompanyName(job.getCompanyName());
            dto.setRole(job.getRole());
            dto.setEligibilityCriteria(job.getEligibilityCriteria());
            dto.setMinCgpa(job.getMinCgpa());
            dto.setPackageOffered(job.getPackageOffered());
            dto.setDeadline(job.getDeadline());
            return dto;
        }).collect(Collectors.toList());
    }

    public Application applyForJob(Integer studentId, Integer jobId, Float cgpa, String branch, MultipartFile resumeFile) throws IOException {
        User user = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        JobOpportunity job = jobOpportunityRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        // STRATEGY PATTERN USED HERE:
        // Instead of writing the CGPA check logic directly here,
        // we delegate it to the eligibilityStrategy object.
        // This way, we can swap strategies without touching this code.
        if (!eligibilityStrategy.isEligible(job, cgpa, branch)) {
            String reason = eligibilityStrategy.getIneligibilityReason(job, cgpa, branch);
            throw new RuntimeException(reason);
        }

        // Check if student already applied to this job
        boolean alreadyApplied = applicationRepository.findByStudent_UserID(studentId).stream()
                .anyMatch(app -> app.getJob().getJobID().equals(jobId));
        if (alreadyApplied) {
            throw new RuntimeException("Already applied to this job");
        }

        // Store resume file in database
        Document document = documentService.storeFile(resumeFile);

        // Create or update student profile
        Student student;
        if (user instanceof Student) {
            studentRepository.updateStudentDetails(studentId, branch, cgpa, document.getId());
            student = studentRepository.findById(studentId).orElseThrow();
        } else {
            studentRepository.upgradeUserToStudent(studentId, branch, cgpa, document.getId());
            student = studentRepository.findById(studentId).orElseThrow();
        }

        // Save application with status "APPLIED"
        Application application = new Application(job, student, "APPLIED");
        return applicationRepository.save(application);
    }

    public List<ApplicationDto> getMyApplications(Integer studentId) {
        return applicationRepository.findByStudent_UserID(studentId).stream().map(application -> {
            ApplicationDto dto = new ApplicationDto();
            dto.setApplicationID(application.getApplicationID());
            dto.setJobId(application.getJob().getJobID());
            dto.setJobCompanyName(application.getJob().getCompanyName());
            dto.setStatus(application.getStatus());
            dto.setAppliedDate(application.getAppliedDate());
            return dto;
        }).collect(Collectors.toList());
    }

    public List<FeedbackDto> getMyInterviewFeedbacks(Integer studentId) {
        return applicationRepository.findByStudent_UserID(studentId).stream()
            .filter(app -> app.getInterview() != null)
            .map(Application::getInterview)
            .flatMap(interview -> {
                return feedbackRepository.findAll().stream().filter(f -> f.getInterview().getId().equals(interview.getId()));
            })
            .map(feedback -> {
                FeedbackDto dto = new FeedbackDto();
                dto.setId(feedback.getId());
                dto.setInterviewId(feedback.getInterview().getId());
                dto.setComments(feedback.getComments());
                dto.setRating(feedback.getRating());
                return dto;
            })
            .collect(Collectors.toList());
    }
}
