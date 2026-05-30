package com.codewithmosh.hackthonpractice.controllers;

import com.codewithmosh.hackthonpractice.dtos.AuthResponse;
import com.codewithmosh.hackthonpractice.dtos.LoginRequest;
import com.codewithmosh.hackthonpractice.dtos.RegisterRequest;
import com.codewithmosh.hackthonpractice.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
