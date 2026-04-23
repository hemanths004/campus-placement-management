package com.placement.app.model.service;

import com.placement.app.model.dto.SignupRequest;
import com.placement.app.model.entity.User;

public interface UserService {
    User registerUser(SignupRequest request) throws Exception;
}
