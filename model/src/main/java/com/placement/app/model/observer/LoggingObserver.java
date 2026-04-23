package com.placement.app.model.observer;

import com.placement.app.model.entity.Application;
import org.springframework.stereotype.Component;

/**
 * CONCRETE OBSERVER #2 — Prints a log message to the console.
 * 
 * This is useful for debugging and audit trail. Every time
 * a status changes, you can see it printed in the server console.
 */
@Component
public class LoggingObserver implements ApplicationObserver {

    @Override
    public void onStatusChange(Application application, String oldStatus, String newStatus) {
        // Simply print to console
        System.out.println("[LOG] Application #" + application.getApplicationID()
                + " | Student: " + application.getStudent().getName()
                + " | Company: " + application.getJob().getCompanyName()
                + " | Status: " + oldStatus + " → " + newStatus);
    }
}
