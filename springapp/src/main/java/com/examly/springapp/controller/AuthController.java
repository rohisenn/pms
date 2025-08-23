package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.model.Role;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder passwordEncoder;
    // @Autowired private JwtUtil jwtUtil; // Add JWT util later

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> req) {
        if (userRepo.existsByEmail(req.get("email"))) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already exists"));
        }
        User user = new User();
        user.setEmail(req.get("email"));
        user.setPasswordHash(passwordEncoder.encode(req.get("password")));
        user.setRole(Role.valueOf(req.get("role")));
        user.setName(req.get("name"));
        userRepo.save(user);
        return ResponseEntity.ok(Map.of("message", "Registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> req) {
        User user = userRepo.findByEmail(req.get("email")).orElse(null);
        if (user == null || !passwordEncoder.matches(req.get("password"), user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid credentials"));
        }
        // String token = jwtUtil.generateToken(user); // Add JWT util later
        return ResponseEntity.ok(Map.of(
            // "token", token,
            "email", user.getEmail(),
            "name", user.getName(),
            "role", user.getRole()
        ));
    }
}
