package com.business.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.business.entities.Admin;
import com.business.services.AdminServices;

import java.util.List;

@RestController
@RequestMapping("/api/admins")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private AdminServices adminServices;

    // ✅ Create Admin
    @PostMapping
    public ResponseEntity<String> addAdmin(@RequestBody Admin admin) {
        adminServices.addAdmin(admin);
        return ResponseEntity.ok("Admin added successfully.");
    }

    // ✅ Get all admins
    @GetMapping
    public ResponseEntity<List<Admin>> getAllAdmins() {
        List<Admin> admins = adminServices.getAll();
        return ResponseEntity.ok(admins);
    }

    // ✅ Get admin by ID
    @GetMapping("/{id}")
    public ResponseEntity<Admin> getAdminById(@PathVariable int id) {
        Admin admin = adminServices.getAdmin(id);
        return ResponseEntity.ok(admin);
    }

    // ✅ Update admin
    @PutMapping("/{id}")
    public ResponseEntity<String> updateAdmin(@PathVariable int id, @RequestBody Admin updatedAdmin) {
        adminServices.update(updatedAdmin, id);
        return ResponseEntity.ok("Admin updated successfully.");
    }

    // ✅ Delete admin
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAdmin(@PathVariable int id) {
        adminServices.delete(id);
        return ResponseEntity.ok("Admin deleted successfully.");
    }
 // ✅ Admin Login
 // Admin Login
    @PostMapping("/login")
    public ResponseEntity<String> loginAdmin(@RequestBody Admin admin) {
        try {
            boolean valid = adminServices.validateAdminCredentials(admin.getAdminEmail(), admin.getAdminPassword());
            if (valid) {
                return ResponseEntity.ok("success");
            } else {
                return ResponseEntity.status(401).body("Invalid email or password");
            }
        } catch (Exception e) {
            // Log the actual error
            e.printStackTrace();
            return ResponseEntity.status(500).body("Server error during login");
        }
    }



}

