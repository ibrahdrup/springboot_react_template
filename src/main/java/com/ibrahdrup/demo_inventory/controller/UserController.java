package com.ibrahdrup.demo_inventory.controller;

import com.ibrahdrup.demo_inventory.entity.User;
import com.ibrahdrup.demo_inventory.services.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<User> getAll(){
        return userService.getAll();
    }

    @GetMapping("/{Id}")
    public User getById(@PathVariable Long Id){
        return userService.getById(Id);
    }

    @PutMapping("/{Id}")
    public User update(@PathVariable Long Id, @RequestBody User user){
        return userService.update(Id,user);
    }

    @PostMapping
    public User create(@RequestBody User user){
        return userService.save(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> credentials) {
        return userService.login(credentials.get("username"), credentials.get("password"));
    }
}
