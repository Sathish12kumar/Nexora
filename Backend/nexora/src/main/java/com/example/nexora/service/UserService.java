package com.example.nexora.service;

import com.example.nexora.model.UsersLogin;
import com.example.nexora.repo.UserRepo;
import com.fasterxml.jackson.annotation.JsonFormat;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepo repo;

    public ResponseEntity<String> addusers(UsersLogin users) {
        if (repo.findByEmail(users.getEmail())==null){
            repo.insert(users);
            return ResponseEntity.status(200).body("User Added successfully!");
        }
        else {
            return ResponseEntity.status(400).body("Try another email!");
        }
    }

    public ResponseEntity<?> regusers(UsersLogin user) {
        UsersLogin user1=repo.findByEmail(user.getEmail());
        if (repo.findByEmail(user.getEmail())!=null){
            if (user1.getPassword()== user.getPassword()){
                return ResponseEntity.status(200).body(user1.getEmail());
            }
            else {
                return ResponseEntity.status(400).body("Password wrong!");
            }
        }
        else {
            return ResponseEntity.status(400).body("No user found!");
        }
    }
}
