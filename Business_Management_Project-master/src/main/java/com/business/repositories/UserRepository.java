package com.business.repositories;

import com.business.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {
    // ✅ Find user by email
    User findByUemail(String uemail);
}
