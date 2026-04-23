package com.placement.app.model.service;

import com.placement.app.model.entity.Role;
import com.placement.app.model.entity.User;
import com.placement.app.model.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;

    public AuthServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public boolean authenticateIncharge(String username, String password) {
        return "admin".equals(username) && "admin@pes".equals(password);
    }

    @Override
    public User authenticateOrRegisterGoogleUser(String email, String name) {
        Optional<User> existingUser = userRepository.findByEmail(email);
        
        if (existingUser.isPresent()) {
            return existingUser.get();
        } else {
            // First time login from Google, register the student automatically
            com.placement.app.model.entity.Student newUser = new com.placement.app.model.entity.Student();
            newUser.setName(name != null ? name : "Student User");
            newUser.setEmail(email);
            // No password for Google authenticated users, or generate random
            newUser.setPassword("GOOGLE_OAUTH_DUMMY_PW_" + System.currentTimeMillis());
            newUser.setRole(Role.STUDENT);
            newUser.setCreatedAt(LocalDateTime.now());
            return userRepository.save(newUser);
        }
    }

    @Override
    public User authenticateStudent(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user.get();
        }
        return null;
    }
}
