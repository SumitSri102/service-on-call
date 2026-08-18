package com.serviceoncall.serviceoncall.service;

import com.serviceoncall.serviceoncall.dto.LoginRequest;
import com.serviceoncall.serviceoncall.dto.UserRequest;
import com.serviceoncall.serviceoncall.dto.UserResponse;
import com.serviceoncall.serviceoncall.entity.User;
import com.serviceoncall.serviceoncall.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

  private final UserRepository userRepository;

  public UserService(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  public UserResponse createUser(UserRequest request) {

    User user = new User();

    user.setName(request.getName());
    user.setEmail(request.getEmail());
    user.setPassword(request.getPassword());
    user.setPhone(request.getPhone());
    user.setRole(request.getRole());

    User savedUser = userRepository.save(user);

    return new UserResponse(
        savedUser.getId(),
        savedUser.getName(),
        savedUser.getEmail(),
        savedUser.getPhone(),
        savedUser.getRole(),
        savedUser.getCreatedAt(),
        savedUser.getUpdatedAt());
  }

  public List<UserResponse> getAllUsers() {

    return userRepository.findAll()
        .stream()
        .map(user -> new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getRole(),
            user.getCreatedAt(),
            user.getUpdatedAt()))
        .toList();
  }

  public UserResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
        .orElseThrow(() -> new RuntimeException("Invalid email or password"));

    if (!user.getPassword().equals(request.getPassword())) {
      throw new RuntimeException("Invalid email or password");
    }

    return new UserResponse(
        user.getId(),
        user.getName(),
        user.getEmail(),
        user.getPhone(),
        user.getRole(),
        user.getCreatedAt(),
        user.getUpdatedAt());
  }
}