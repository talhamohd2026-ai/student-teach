package com.example.teacherstudent.controller;

import com.example.teacherstudent.dto.student.CreateStudentRequest;
import com.example.teacherstudent.dto.student.StudentDto;
import com.example.teacherstudent.dto.student.UpdateStudentRequest;
import com.example.teacherstudent.security.JwtService;
import com.example.teacherstudent.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentsController {
    private final StudentService studentService;
    private final JwtService jwtService;

    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public Map<String, Object> createStudent(@Valid @RequestBody CreateStudentRequest request,
                                             @RequestHeader("Authorization") String authorization) {
        Long teacherId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.createStudent(teacherId, request);
    }

    @GetMapping
    @PreAuthorize("hasRole('TEACHER')")
    public List<StudentDto> getAllStudents(@RequestParam(required = false) String name,
                                           @RequestParam(required = false) String className,
                                           @RequestHeader("Authorization") String authorization) {
        Long teacherId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.getAll(teacherId, name, className);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public StudentDto getStudentById(@PathVariable Long id,
                                     @RequestHeader("Authorization") String authorization) {
        Long teacherId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.getById(teacherId, id);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public StudentDto updateStudent(@PathVariable Long id,
                                    @Valid @RequestBody UpdateStudentRequest request,
                                    @RequestHeader("Authorization") String authorization) {
        Long teacherId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.update(teacherId, id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('TEACHER')")
    public Map<String, String> deleteStudent(@PathVariable Long id,
                                             @RequestHeader("Authorization") String authorization) {
        Long teacherId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.delete(teacherId, id);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('STUDENT')")
    public StudentDto studentMe(@RequestHeader("Authorization") String authorization) {
        Long studentId = jwtService.extractUserId(authorization.replace("Bearer ", ""));
        return studentService.getStudentOwnProfile(studentId);
    }
}
