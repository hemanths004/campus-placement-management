package com.placement.app.controller;

import com.placement.app.model.dto.ApplicationDto;
import com.placement.app.model.dto.FeedbackDto;
import com.placement.app.model.dto.JobDto;
import com.placement.app.model.dto.PlacementReportDto;
import com.placement.app.model.entity.Application;
import com.placement.app.model.entity.Feedback;
import com.placement.app.model.entity.JobOpportunity;
import com.placement.app.model.service.InchargeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incharge")
public class InchargeController {

    private final InchargeService inchargeService;

    public InchargeController(InchargeService inchargeService) {
        this.inchargeService = inchargeService;
    }

    @PostMapping("/jobs")
    public ResponseEntity<JobOpportunity> postJob(@RequestBody JobDto jobDto) {
        JobOpportunity createdJob = inchargeService.postJob(jobDto);
        return ResponseEntity.ok(createdJob);
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Integer id) {
        inchargeService.deleteJob(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/jobs")
    public ResponseEntity<List<JobDto>> getAllJobs() {
        return ResponseEntity.ok(inchargeService.getAllJobs());
    }

    @GetMapping("/applications")
    public ResponseEntity<List<ApplicationDto>> getAllApplications() {
        return ResponseEntity.ok(inchargeService.getAllApplications());
    }

    @PutMapping("/applications/{id}/status")
    public ResponseEntity<Application> updateApplicationStatus(
            @PathVariable Integer id, 
            @RequestParam String status) {
        Application updatedApp = inchargeService.updateApplicationStatus(id, status);
        return ResponseEntity.ok(updatedApp);
    }

    @GetMapping("/reports")
    public ResponseEntity<PlacementReportDto> generateReport() {
        return ResponseEntity.ok(inchargeService.generatePlacementReport());
    }

    @PostMapping("/feedback")
    public ResponseEntity<Feedback> provideFeedback(@RequestBody FeedbackDto dto) {
        return ResponseEntity.ok(inchargeService.provideFeedback(dto));
    }

    @GetMapping("/feedback")
    public ResponseEntity<List<FeedbackDto>> getFeedbacks() {
        return ResponseEntity.ok(inchargeService.getAllCompanyFeedbacks());
    }
}
