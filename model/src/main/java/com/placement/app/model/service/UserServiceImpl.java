package com.placement.app.model.service;

import com.placement.app.model.dto.SignupRequest;
import com.placement.app.model.entity.Role;
import com.placement.app.model.entity.User;
import com.placement.app.model.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(SignupRequest request) throws Exception {
        // Check if email is already taken
        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());
        if (existingUser.isPresent()) {
            throw new Exception("Email is already registered.");
        }

        // Mapping DTO to Entity
        User newUser = new User();
        newUser.setName(request.getName());
        newUser.setEmail(request.getEmail());
        newUser.setPassword(request.getPassword()); // Storing as plain text per milestone 1 plan

        // Determine Role
        if ("admin".equalsIgnoreCase(request.getRole())) {
            newUser.setRole(Role.ADMIN);
        } else {
            newUser.setRole(Role.STUDENT);
        }

        return userRepository.save(newUser);
    }
}
