package com.placement.app.model.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.PrimaryKeyJoinColumn;

@Entity
@Table(name = "placement_incharges")
@PrimaryKeyJoinColumn(name = "user_id")
public class PlacementInCharge extends User {

    private String designation;

    public PlacementInCharge() {}

    public PlacementInCharge(String name, String email, String password, Role role, String designation) {
        super(name, email, password, role);
        this.designation = designation;
    }

    // UML Methods
    public void postJobOpportunities() {}
    public void defineEligibilityCriteria() {}
    public void manageStudentApplications() {}
    public void scheduleInterview() {}
    public void generatePlacementReports() {}
    public void monitorPlacementActivities() {}

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }
}
