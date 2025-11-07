package com.example.nexora.repo;

import com.example.nexora.model.Cart;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartRepo extends MongoRepository<Cart, ObjectId> {
    List<Cart> findByUserId(String userId);
    Cart findByProductId(int productId);
}
