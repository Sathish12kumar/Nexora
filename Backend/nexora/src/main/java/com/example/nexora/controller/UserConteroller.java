package com.example.nexora.controller;

import com.example.nexora.model.UsersLogin;
import com.example.nexora.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("user")
public class UserConteroller {
    @Autowired
    private UserService service;

    @PostMapping("/login")
    public ResponseEntity<String> addusers(@RequestBody UsersLogin users){
        return service.addusers(users);
    }

    @PostMapping("/register")
    public ResponseEntity<String> reguser(@RequestBody UsersLogin user){
        return  service.regusers(user);
    }
}
