package com.business.controllers;

import com.business.entities.User;
import com.business.services.UserServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserServices userServices;

    // ✅ Add User
    @PostMapping
    public ResponseEntity<String> addUser(@RequestBody User user) {
        userServices.addUser(user);
        return ResponseEntity.ok("User added successfully.");
    }

    // ✅ Get All Users
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userServices.getAllUser();
        return ResponseEntity.ok(users);
    }

    // ✅ Get User by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable int id) {
        User user = userServices.getUser(id);
        return ResponseEntity.ok(user);
    }

    // ✅ Update User
    @PutMapping("/{id}")
    public ResponseEntity<String> updateUser(@PathVariable int id, @RequestBody User updatedUser) {
        userServices.updateUser(updatedUser, id);
        return ResponseEntity.ok("User updated successfully.");
    }

    // ✅ Delete User
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable int id) {
        userServices.deleteUser(id);
        return ResponseEntity.ok("User deleted successfully.");
    }

    // ✅ Login User
    @PostMapping("/login")
    public ResponseEntity<String> loginUser(@RequestBody User user) {
        User existingUser = userServices.findByEmail(user.getUemail());

        if (existingUser != null && existingUser.getUpassword().equals(user.getUpassword())) {
            return ResponseEntity.ok("success");
        } else {
            return ResponseEntity.status(401).body("Invalid email or password");
        }
    }
}
