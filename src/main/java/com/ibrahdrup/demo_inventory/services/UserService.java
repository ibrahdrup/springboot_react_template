package com.ibrahdrup.demo_inventory.services;

import com.ibrahdrup.demo_inventory.entity.User;
import com.ibrahdrup.demo_inventory.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository){
        this.userRepository=userRepository;
    }

    public List<User> getAll(){
        return userRepository.findAll();
    }

    public User getById(Long Id){
        return userRepository.findById(Id).orElseThrow(
                ()-> new RuntimeException("User not Found")
        );
    }

    public User save(User user){
        return userRepository.save(user);
    }

    public User update(Long Id, User user){
        var existing= getById(Id);
        existing.setRole(user.getRole());
        existing.setUsername(user.getUsername());
        existing.setPassword(user.getPassword());

        return userRepository.save(existing);
    }

    // Simple Login logic for interview purposes
    public User login(String username, String password) {
        return userRepository.findAll().stream()
                .filter(u -> u.getUsername().equals(username) && u.getPassword().equals(password))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Invalid Credentials"));
    }
}
