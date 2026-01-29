package com.backend.controller;

import com.backend.model.User;
import com.backend.repository.UserRepository;
import com.backend.service.EmailService;
import com.backend.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // IMPORTANT
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private OtpService otpService;

    // ================= REGISTER =================
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            return "Email already registered";
        }

        String otp = otpService.generateOtp();
        user.setOtp(otp);
        user.setVerified(false);

        userRepository.save(user);
        emailService.sendOtpEmail(user.getEmail(), otp);

        return "OTP sent to email";
    }

    // ================= VERIFY OTP =================
    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestBody User request) {

        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

        if (optionalUser.isEmpty()) {
            return "User not found";
        }

        User user = optionalUser.get();

        if (user.getOtp() == null || !user.getOtp().equals(request.getOtp())) {
            return "Invalid OTP";
        }

        user.setVerified(true);
        user.setOtp(null);
        userRepository.save(user);

        return "Registration successful";
    }

    // ================= LOGIN =================
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        Optional<User> optionalUser = userRepository.findByEmail(user.getEmail());

        if (optionalUser.isEmpty()) {
            return "Invalid credentials";
        }

        User existingUser = optionalUser.get();

        if (!existingUser.getPassword().equals(user.getPassword())) {
            return "Invalid credentials";
        }

        if (!existingUser.isVerified()) {
            return "Please verify your email first";
        }

        return "Login successful";
    }
}
