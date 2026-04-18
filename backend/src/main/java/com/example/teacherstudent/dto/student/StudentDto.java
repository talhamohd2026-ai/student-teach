package com.example.teacherstudent.dto.student;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class StudentDto {
    private Long id;
    private String fullName;
    private String className;
    private String rollNumber;
    private String dateOfBirth;
    private String parentContact;
    private String email;
    private String loginPassword;
}
