package com.placement.app.model.repository;

import com.placement.app.model.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    Student findByEmail(String email);

    @Modifying
    @Transactional
    @Query(value = "INSERT INTO students (user_id, branch, cgpa, resume_id) VALUES (?1, ?2, ?3, ?4)", nativeQuery = true)
    void upgradeUserToStudent(Integer userId, String branch, Float cgpa, Long resumeId);

    @Modifying
    @Transactional
    @Query(value = "UPDATE students SET branch = ?2, cgpa = ?3, resume_id = ?4 WHERE user_id = ?1", nativeQuery = true)
    void updateStudentDetails(Integer userId, String branch, Float cgpa, Long resumeId);
}
