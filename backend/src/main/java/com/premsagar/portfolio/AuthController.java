package com.premsagar.portfolio;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final JwtService jwt;
    private final String adminPassword;

    public AuthController(JwtService jwt, @Value("${app.admin-password}") String adminPassword) {
        this.jwt = jwt;
        this.adminPassword = adminPassword;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> body) {
        String pw = body.getOrDefault("password", "");
        boolean ok = MessageDigest.isEqual(pw.getBytes(StandardCharsets.UTF_8),
                adminPassword.getBytes(StandardCharsets.UTF_8));
        if (!ok) {
            try { Thread.sleep(800); } catch (InterruptedException ignored) { Thread.currentThread().interrupt(); }
            return ResponseEntity.status(401).body(Map.of("error", "Invalid password"));
        }
        return ResponseEntity.ok(Map.of("token", jwt.create()));
    }
}
