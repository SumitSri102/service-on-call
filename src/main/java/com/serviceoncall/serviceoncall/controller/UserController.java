package com.serviceoncall.serviceoncall.controller;

import com.serviceoncall.serviceoncall.dto.LoginRequest;
import com.serviceoncall.serviceoncall.dto.UserRequest;
import com.serviceoncall.serviceoncall.dto.UserResponse;
import com.serviceoncall.serviceoncall.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://service-on-call-iota.vercel.app"
})
@RequestMapping("/api/users")
public class UserController {

  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @PostMapping
  public UserResponse createUser(@RequestBody UserRequest request) {
    return userService.createUser(request);
  }

  @GetMapping
  public List<UserResponse> getAllUsers() {
    return userService.getAllUsers();
  }

  @PostMapping("/login")
  public UserResponse login(@RequestBody LoginRequest request) {
    return userService.login(request);
  }
}