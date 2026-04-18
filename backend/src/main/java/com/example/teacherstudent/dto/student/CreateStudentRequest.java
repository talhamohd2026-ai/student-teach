package com.example.teacherstudent.dto.student;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateStudentRequest {
    @NotBlank
    private String fullName;

    @NotBlank
    private String className;

    @NotBlank
    private String rollNumber;

    @NotNull
    private LocalDate dateOfBirth;

    @NotBlank
    private String parentContact;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String password;
}
