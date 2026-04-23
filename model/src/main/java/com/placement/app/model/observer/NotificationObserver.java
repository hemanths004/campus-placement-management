package com.placement.app.model.observer;

import com.placement.app.model.entity.Application;
import com.placement.app.model.entity.Notification;
import com.placement.app.model.repository.NotificationRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

/**
 * CONCRETE OBSERVER #1 — Saves a notification to the database.
 * 
 * When an application status changes, this observer creates a
 * Notification record and saves it to the 'notifications' table.
 */
@Component
public class NotificationObserver implements ApplicationObserver {

    private final NotificationRepository notificationRepository;

    public NotificationObserver(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Override
    public void onStatusChange(Application application, String oldStatus, String newStatus) {
        // Build a simple message
        String message = "Application for " + application.getStudent().getName()
                + " at " + application.getJob().getCompanyName()
                + " changed: " + oldStatus + " → " + newStatus;

        // Save it to the database
        Notification notification = new Notification();
        notification.setMessage(message);
        notification.setDate(LocalDateTime.now());
        notificationRepository.save(notification);
    }
}
