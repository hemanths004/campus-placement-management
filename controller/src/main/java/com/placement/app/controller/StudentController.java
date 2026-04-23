package com.placement.app.controller;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.entity.Application;
import com.placement.app.model.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/jobs")
    public ResponseEntity<List<JobDto>> getJobAlerts() {
        return ResponseEntity.ok(studentService.getAllAvailableJobs());
    }

    @PostMapping(path = "/apply", consumes = "multipart/form-data")
    public ResponseEntity<?> applyForJob(
            @RequestParam("studentId") Integer studentId,
            @RequestParam("jobId") Integer jobId,
            @RequestParam("cgpa") Float cgpa,
            @RequestParam("branch") String branch,
            @RequestPart("resume") MultipartFile resume) {
        
        try {
            Application application = studentService.applyForJob(studentId, jobId, cgpa, branch, resume);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{studentId}/applications")
    public ResponseEntity<List<ApplicationDto>> trackApplications(@PathVariable Integer studentId) {
        return ResponseEntity.ok(studentService.getMyApplications(studentId));
    }

    @GetMapping("/{studentId}/feedback")
    public ResponseEntity<List<FeedbackDto>> getCompanyFeedback(@PathVariable Integer studentId) {
        return ResponseEntity.ok(studentService.getMyInterviewFeedbacks(studentId));
    }
}
