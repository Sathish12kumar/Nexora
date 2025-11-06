package com.example.nexora.repo;

import com.example.nexora.model.UsersLogin;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepo extends MongoRepository<UsersLogin,ObjectId> {
    UsersLogin findByEmail(String email);
}
