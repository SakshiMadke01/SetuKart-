package com.business.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.entities.User;
import com.business.repositories.UserRepository;

@Service
public class UserServices {

    @Autowired
    private UserRepository userRepository;

    // ✅ Get All Users
    public List<User> getAllUser() {
        return (List<User>) this.userRepository.findAll();
    }

    // ✅ Get Single User by ID
    public User getUser(int id) {
        Optional<User> optional = this.userRepository.findById(id);
        return optional.orElse(null);
    }

    // ✅ Get Single User by Email
    public User findByEmail(String email) {
        return this.userRepository.findByUemail(email);
    }

    // ✅ Update User
    public void updateUser(User user, int id) {
        user.setU_id(id); // Ensure ID is set
        this.userRepository.save(user);
    }

    // ✅ Delete User
    public void deleteUser(int id) {
        this.userRepository.deleteById(id);
    }

    // ✅ Add User
    public void addUser(User user) {
        this.userRepository.save(user);
    }

    // ✅ Validate login credentials (Optional helper)
    public boolean validateLoginCredentials(String email, String password) {
        User user = findByEmail(email);
        if (user != null && user.getUpassword().equals(password)) {
            return true;
        }
        return false;
    }
}
