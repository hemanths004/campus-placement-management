package com.placement.app.model.observer;

import com.placement.app.model.entity.Application;

/**
 * OBSERVER PATTERN (Behavioral Design Pattern)
 * 
 * Problem: When an application status changes (APPLIED → ACCEPTED),
 *          we want to do MULTIPLE things — save a notification,
 *          log it, maybe send an email in the future.
 *          But we don't want to clutter the status update code.
 * 
 * Solution: Define this interface. Any class that implements it
 *           will automatically be called when a status changes.
 * 
 * Think of it like YouTube subscribers — when a new video (status change)
 * is posted, all subscribers (observers) get notified automatically.
 */
public interface ApplicationObserver {

    void onStatusChange(Application application, String oldStatus, String newStatus);
}
