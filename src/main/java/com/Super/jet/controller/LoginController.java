package com.Super.jet.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200") // Enable CORS for Angular
public class LoginController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String password = credentials.get("password");
        
        // Simple admin check in Java
        if ("admin123".equals(password)) {
            return ResponseEntity.ok().body(Map.of("message", "Login successful", "role", "ADMIN"));
        } else {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
        }
    }
}
