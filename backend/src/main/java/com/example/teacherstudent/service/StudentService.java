package com.example.teacherstudent.service;

import com.example.teacherstudent.dto.student.CreateStudentRequest;
import com.example.teacherstudent.dto.student.StudentDto;
import com.example.teacherstudent.dto.student.UpdateStudentRequest;
import com.example.teacherstudent.entity.Student;
import com.example.teacherstudent.entity.Teacher;
import com.example.teacherstudent.repo.StudentRepository;
import com.example.teacherstudent.repo.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;

    public Map<String, Object> createStudent(Long teacherId, CreateStudentRequest request) {
        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Student email already exists");
        }

        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new IllegalArgumentException("Teacher not found"));

        Student student = Student.builder()
                .fullName(request.getFullName())
                .className(request.getClassName())
                .rollNumber(request.getRollNumber())
                .dateOfBirth(request.getDateOfBirth())
                .parentContact(request.getParentContact())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .teacher(teacher)
                .createdAt(LocalDateTime.now())
                .build();
        student = studentRepository.save(student);

        return Map.of(
                "message", "Student created successfully",
                "student", toDto(student, request.getPassword())
        );
    }

    public List<StudentDto> getAll(Long teacherId, String name, String className) {
        String n = name == null ? "" : name.trim();
        String c = className == null ? "" : className.trim();
        return studentRepository.findByTeacherIdAndFullNameContainingIgnoreCaseAndClassNameContainingIgnoreCase(
                        teacherId, n, c
                ).stream()
                .map(s -> toDto(s, null))
                .toList();
    }

    public StudentDto getById(Long teacherId, Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        if (!student.getTeacher().getId().equals(teacherId)) {
            throw new IllegalArgumentException("Unauthorized student access");
        }
        return toDto(student, null);
    }

    public StudentDto update(Long teacherId, Long studentId, UpdateStudentRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        if (!student.getTeacher().getId().equals(teacherId)) {
            throw new IllegalArgumentException("Unauthorized student update");
        }

        if (!student.getEmail().equals(request.getEmail()) && studentRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already in use");
        }

        student.setFullName(request.getFullName());
        student.setClassName(request.getClassName());
        student.setRollNumber(request.getRollNumber());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setParentContact(request.getParentContact());
        student.setEmail(request.getEmail());
        student = studentRepository.save(student);
        return toDto(student, null);
    }

    public Map<String, String> delete(Long teacherId, Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        if (!student.getTeacher().getId().equals(teacherId)) {
            throw new IllegalArgumentException("Unauthorized student delete");
        }
        studentRepository.delete(student);
        return Map.of("message", "Student deleted successfully");
    }

    public StudentDto getStudentOwnProfile(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        return toDto(student, null);
    }

    private StudentDto toDto(Student student, String loginPassword) {
        return StudentDto.builder()
                .id(student.getId())
                .fullName(student.getFullName())
                .className(student.getClassName())
                .rollNumber(student.getRollNumber())
                .dateOfBirth(student.getDateOfBirth().toString())
                .parentContact(student.getParentContact())
                .email(student.getEmail())
                .loginPassword(loginPassword)
                .build();
    }
}
