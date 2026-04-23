package com.placement.app.model.service;

import com.placement.app.model.entity.User;

public interface AuthService {
    boolean authenticateIncharge(String username, String password);
    User authenticateOrRegisterGoogleUser(String email, String name);
    User authenticateStudent(String email, String password);
}
