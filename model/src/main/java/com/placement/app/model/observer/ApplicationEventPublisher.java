package com.placement.app.model.observer;

import com.placement.app.model.entity.Application;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * PUBLISHER (Subject) — Maintains a list of observers and notifies them.
 * 
 * Think of this as a YouTube channel:
 * - addObserver()  = someone subscribes
 * - removeObserver() = someone unsubscribes
 * - notifyStatusChange() = new video uploaded, all subscribers get notified
 * 
 * Spring automatically finds all classes that implement ApplicationObserver
 * (NotificationObserver and LoggingObserver) and passes them via constructor.
 */
@Component
public class ApplicationEventPublisher {

    private final List<ApplicationObserver> observers;

    // Spring injects NotificationObserver and LoggingObserver automatically
    public ApplicationEventPublisher(List<ApplicationObserver> observers) {
        this.observers = observers;
    }

    public void addObserver(ApplicationObserver observer) {
        observers.add(observer);
    }

    public void removeObserver(ApplicationObserver observer) {
        observers.remove(observer);
    }

    // Loops through ALL observers and calls their onStatusChange method
    public void notifyStatusChange(Application application, String oldStatus, String newStatus) {
        for (ApplicationObserver observer : observers) {
            observer.onStatusChange(application, oldStatus, newStatus);
        }
    }
}
