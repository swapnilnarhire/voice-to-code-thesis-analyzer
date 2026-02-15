import { ChartData, GeneratedFile } from './types';

export const PERFORMANCE_DATA: ChartData[] = [
  { name: 'Keyboard Task Time (min)', value: 42.6, group: 'Keyboard' },
  { name: 'Voice Task Time (min)', value: 24.8, group: 'Voice' },
];

export const WER_DATA: ChartData[] = [
  { name: 'Base Whisper', value: 14.8, group: 'WER %' },
  { name: 'Fine-Tuned ASR', value: 7.9, group: 'WER %' },
];

export const SATISFACTION_DATA: ChartData[] = [
  { name: 'Keyboard', value: 3.6 },
  { name: 'Voice-to-Code', value: 4.3 },
];

export const SAMPLE_GENERATED_CODE: GeneratedFile[] = [
  {
    filename: 'User.java',
    language: 'java',
    content: `package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password; // Should be hashed in service layer

    private String role;
}`
  },
  {
    filename: 'UserController.java',
    language: 'java',
    content: `package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        return ResponseEntity.ok(userService.save(user));
    }
}`
  },
  {
    filename: 'RegisterForm.tsx',
    language: 'typescript',
    content: `import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';

export const RegisterForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = async () => {
    // API call integration
    console.log("Submitting", formData);
  };

  return (
    <Box className="p-4 border rounded shadow-md max-w-md mx-auto">
      <Typography variant="h5" className="mb-4">Create User</Typography>
      <TextField 
        fullWidth label="Email" variant="outlined" className="mb-4"
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      <TextField 
        fullWidth label="Password" type="password" variant="outlined" className="mb-4"
        onChange={(e) => setFormData({...formData, password: e.target.value})}
      />
      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Register
      </Button>
    </Box>
  );
};`
  },
  {
    filename: 'schema.sql',
    language: 'sql',
    content: `CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50)
);`
  }
];

export const ANALYSIS_POINTS = [
  {
    title: "Boilerplate Burden",
    description: "The research identifies that 60% of developer time is spent on non-core engineering (scaffolding/config).",
    icon: "clock"
  },
  {
    title: "Multi-Layered Architecture",
    description: "Unlike Copilot (snippet-focused), this system orchestrates Backend (Spring), Frontend (React), and DB (JPA) simultaneously.",
    icon: "layers"
  },
  {
    title: "Domain-Adapted ASR",
    description: "Fine-tuning Whisper/Wav2Vec2 reduced WER from 14.8% to 7.9% specifically for technical jargon.",
    icon: "mic"
  },
  {
    title: "Deterministic Validation",
    description: "A crucial 4th layer: AST parsing and compilation checks ensure generated code actually runs before showing it to the user.",
    icon: "check"
  }
];