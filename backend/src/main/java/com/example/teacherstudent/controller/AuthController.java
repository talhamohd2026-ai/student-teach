package com.example.teacherstudent.controller;

import com.example.teacherstudent.dto.auth.LoginRequest;
import com.example.teacherstudent.dto.auth.TeacherRegisterRequest;
import com.example.teacherstudent.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/teacher/register")
    public Map<String, Object> teacherRegister(@Valid @RequestBody TeacherRegisterRequest request) {
        return authService.registerTeacher(request);
    }

    @PostMapping("/teacher/login")
    public Map<String, Object> teacherLogin(@Valid @RequestBody LoginRequest request) {
        return authService.teacherLogin(request);
    }

    @PostMapping("/student/login")
    public Map<String, Object> studentLogin(@Valid @RequestBody LoginRequest request) {
        return authService.studentLogin(request);
    }

    @GetMapping("/me")
    public Object me(@RequestHeader("Authorization") String authorization) {
        String token = authorization.replace("Bearer ", "");
        return authService.me(token);
    }
}
