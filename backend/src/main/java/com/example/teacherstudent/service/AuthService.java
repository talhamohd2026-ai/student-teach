package com.example.teacherstudent.service;

import com.example.teacherstudent.dto.auth.LoginRequest;
import com.example.teacherstudent.dto.auth.TeacherRegisterRequest;
import com.example.teacherstudent.dto.common.MeResponse;
import com.example.teacherstudent.entity.Student;
import com.example.teacherstudent.entity.Teacher;
import com.example.teacherstudent.repo.StudentRepository;
import com.example.teacherstudent.repo.TeacherRepository;
import com.example.teacherstudent.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public Map<String, Object> registerTeacher(TeacherRegisterRequest request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new IllegalArgumentException("Password and confirm password do not match");
        }
        if (teacherRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Teacher email already exists");
        }

        Teacher teacher = Teacher.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .subject(request.getSubject())
                .createdAt(LocalDateTime.now())
                .build();
        teacher = teacherRepository.save(teacher);

        return Map.of(
                "message", "Teacher registration successful",
                "teacherId", teacher.getId()
        );
    }

    public Map<String, Object> teacherLogin(LoginRequest request) {
        Teacher teacher = teacherRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid teacher credentials"));
        if (!passwordEncoder.matches(request.getPassword(), teacher.getPassword())) {
            throw new IllegalArgumentException("Invalid teacher credentials");
        }

        String token = jwtService.generateToken(teacher.getEmail(), "TEACHER", teacher.getId());
        return Map.of(
                "token", token,
                "role", "TEACHER",
                "name", teacher.getFullName()
        );
    }

    public Map<String, Object> studentLogin(LoginRequest request) {
        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid student credentials"));
        if (!passwordEncoder.matches(request.getPassword(), student.getPassword())) {
            throw new IllegalArgumentException("Invalid student credentials");
        }

        String token = jwtService.generateToken(student.getEmail(), "STUDENT", student.getId());
        return Map.of(
                "token", token,
                "role", "STUDENT",
                "name", student.getFullName()
        );
    }

    public MeResponse me(String token) {
        String role = jwtService.extractRole(token);
        Long userId = jwtService.extractUserId(token);

        if ("TEACHER".equals(role)) {
            Teacher teacher = teacherRepository.findById(userId)
                    .orElseThrow(() -> new IllegalArgumentException("Teacher not found"));
            return MeResponse.builder()
                    .id(teacher.getId())
                    .role("TEACHER")
                    .fullName(teacher.getFullName())
                    .email(teacher.getEmail())
                    .subject(teacher.getSubject())
                    .build();
        }

        Student student = studentRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        return MeResponse.builder()
                .id(student.getId())
                .role("STUDENT")
                .fullName(student.getFullName())
                .email(student.getEmail())
                .className(student.getClassName())
                .rollNumber(student.getRollNumber())
                .dateOfBirth(student.getDateOfBirth().toString())
                .parentContact(student.getParentContact())
                .build();
    }
}
