package com.ibrahdrup.demo_inventory.controller;

import com.ibrahdrup.demo_inventory.entity.User;
import com.ibrahdrup.demo_inventory.services.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> credentials) {
        return userService.login(credentials.get("username"), credentials.get("password"));
    }
}
