package com.example.nexora.model;

import lombok.Data;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.mapping.MongoId;

@Data
public class UsersLogin {
    @MongoId
    private ObjectId _id;
    private String firstname;
    private String lastname;
    private String email;
    private int password;
}
