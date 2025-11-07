package com.example.nexora.service;

import com.example.nexora.model.UsersLogin;
import com.example.nexora.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepo repo;

    public ResponseEntity<String> addusers(UsersLogin users) {
        if (repo.findByEmail(users.getEmail())==null){
            repo.insert(users);
            return ResponseEntity.ok("User Added successfully!");
        }
        else {
            return ResponseEntity.badRequest().body("Try another email!");
        }
    }

    public ResponseEntity<?> regusers(UsersLogin user) {
        UsersLogin user1=repo.findByEmail(user.getEmail());
        if (repo.findByEmail(user.getEmail())!=null){
            if (user1.getPassword()== user.getPassword()){
                return ResponseEntity.ok(Map.of("email",user1.getEmail()));
            }
            else {
                return ResponseEntity.badRequest().body("Password wrong!");
            }
        }
        else {
            return ResponseEntity.badRequest().body("No user found!");
        }
    }
}
