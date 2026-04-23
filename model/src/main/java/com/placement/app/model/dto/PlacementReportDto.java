package com.placement.app.model.dto;

public class PlacementReportDto {
    private long totalJobs;
    private long totalApplications;
    private long totalPlacedStudents;

    public PlacementReportDto(long totalJobs, long totalApplications, long totalPlacedStudents) {
        this.totalJobs = totalJobs;
        this.totalApplications = totalApplications;
        this.totalPlacedStudents = totalPlacedStudents;
    }

    public long getTotalJobs() { return totalJobs; }
    public void setTotalJobs(long totalJobs) { this.totalJobs = totalJobs; }
    public long getTotalApplications() { return totalApplications; }
    public void setTotalApplications(long totalApplications) { this.totalApplications = totalApplications; }
    public long getTotalPlacedStudents() { return totalPlacedStudents; }
    public void setTotalPlacedStudents(long totalPlacedStudents) { this.totalPlacedStudents = totalPlacedStudents; }
}
