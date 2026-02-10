package com.student.student_management_system.repository;

import com.student.student_management_system.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    // මේකෙන් අපිට Save, Delete, FindAll වගේ වැඩ කෑලි ඔක්කොම නිකන්ම ලැබෙනවා.
}
