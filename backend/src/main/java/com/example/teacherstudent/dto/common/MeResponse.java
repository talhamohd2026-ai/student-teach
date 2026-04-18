package com.example.teacherstudent.dto.common;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MeResponse {
    private Long id;
    private String role;
    private String fullName;
    private String email;
    private String subject;
    private String className;
    private String rollNumber;
    private String dateOfBirth;
    private String parentContact;
}
