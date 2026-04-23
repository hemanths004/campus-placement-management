package com.placement.app.model.service;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.dto.PlacementReportDto;
import com.placement.app.model.entity.*;
import com.placement.app.model.observer.ApplicationEventPublisher;
import com.placement.app.model.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InchargeServiceImpl implements InchargeService {

    private final JobOpportunityRepository jobOpportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final FeedbackRepository feedbackRepository;
    private final InterviewRepository interviewRepository;

    // OBSERVER PATTERN: This publisher notifies all observers when status changes
    private final ApplicationEventPublisher applicationEventPublisher;

    public InchargeServiceImpl(JobOpportunityRepository jobOpportunityRepository,
                               ApplicationRepository applicationRepository,
                               StudentRepository studentRepository,
                               FeedbackRepository feedbackRepository,
                               InterviewRepository interviewRepository,
                               ApplicationEventPublisher applicationEventPublisher) {
        this.jobOpportunityRepository = jobOpportunityRepository;
        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
        this.feedbackRepository = feedbackRepository;
        this.interviewRepository = interviewRepository;
        this.applicationEventPublisher = applicationEventPublisher;
    }

    public JobOpportunity postJob(JobDto jobDto) {
        // BUILDER PATTERN USED HERE:
        // Instead of: new JobOpportunity(name, role, pkg, deadline, criteria, cgpa)
        // We use the Builder to set each field by name — much more readable
        JobOpportunity job = new JobOpportunityBuilder()
                .setCompanyName(jobDto.getCompanyName())
                .setRole(jobDto.getRole())
                .setPackageOffered(jobDto.getPackageOffered())
                .setDeadline(LocalDateTime.now().plusMonths(1))
                .setEligibilityCriteria(jobDto.getEligibilityCriteria())
                .setMinCgpa(jobDto.getMinCgpa())
                .build();

        return jobOpportunityRepository.save(job);
    }

    @org.springframework.transaction.annotation.Transactional
    public void deleteJob(Integer jobId) {
        // Delete all applications for this job first, then delete the job
        List<Application> apps = applicationRepository.findByJob_JobID(jobId);
        applicationRepository.deleteAll(apps);
        jobOpportunityRepository.deleteById(jobId);
    }

    public List<JobDto> getAllJobs() {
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

    public List<ApplicationDto> getAllApplications() {
        return applicationRepository.findAll().stream().map(this::mapToApplicationDto).collect(Collectors.toList());
    }

    public Application updateApplicationStatus(Integer applicationId, String status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // Save the old status before changing
        String oldStatus = application.getStatus();
        application.setStatus(status);
        Application savedApp = applicationRepository.save(application);

        // OBSERVER PATTERN USED HERE:
        // This single line notifies ALL observers (NotificationObserver + LoggingObserver)
        // NotificationObserver → saves a message to the 'notifications' table
        // LoggingObserver → prints a log to the server console
        applicationEventPublisher.notifyStatusChange(savedApp, oldStatus, status);

        return savedApp;
    }

    public PlacementReportDto generatePlacementReport() {
        long totalJobs = jobOpportunityRepository.count();
        long totalApplications = applicationRepository.count();
        long totalPlaced = applicationRepository.countByStatus("ACCEPTED");
        return new PlacementReportDto(totalJobs, totalApplications, totalPlaced);
    }

    public Feedback provideFeedback(FeedbackDto dto) {
        Interview interview;
        if (dto.getInterviewId() != null) {
            interview = interviewRepository.findById(dto.getInterviewId())
                    .orElseGet(() -> interviewRepository.save(new Interview()));
        } else {
            interview = interviewRepository.save(new Interview());
        }

        Feedback feedback = new Feedback(interview, dto.getComments(), dto.getRating());
        return feedbackRepository.save(feedback);
    }

    public List<FeedbackDto> getAllCompanyFeedbacks() {
        return feedbackRepository.findAll().stream().map(feedback -> {
            FeedbackDto dto = new FeedbackDto();
            dto.setId(feedback.getId());
            dto.setInterviewId(feedback.getInterview().getId());
            dto.setComments(feedback.getComments());
            dto.setRating(feedback.getRating());
            return dto;
        }).collect(Collectors.toList());
    }

    private ApplicationDto mapToApplicationDto(Application application) {
        ApplicationDto dto = new ApplicationDto();
        dto.setApplicationID(application.getApplicationID());
        dto.setJobId(application.getJob().getJobID());
        dto.setJobCompanyName(application.getJob().getCompanyName());
        dto.setJobRole(application.getJob().getRole());
        dto.setStudentId(application.getStudent().getUserID());
        dto.setStudentName(application.getStudent().getName());
        dto.setStudentEmail(application.getStudent().getEmail());
        dto.setStatus(application.getStatus());
        dto.setAppliedDate(application.getAppliedDate());

        Student profile = application.getStudent();
        if (profile != null) {
            dto.setStudentBranch(profile.getBranch());
            dto.setStudentCgpa(profile.getCgpa());
            if (profile.getResume() != null) {
                dto.setResumeId(profile.getResume().getId());
            }
        }
        return dto;
    }
}
