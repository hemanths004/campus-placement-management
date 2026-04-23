package com.placement.app.model.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "feedbacks")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interviewID", nullable = false)
    private Interview interview;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String comments;

    private Integer rating;

    public Feedback() {}

    public Feedback(Interview interview, String comments, Integer rating) {
        this.interview = interview;
        this.comments = comments;
        this.rating = rating;
    }

    // UML Methods
    public void addFeedback() {}
    public void viewFeedback() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
}
