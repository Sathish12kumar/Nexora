package com.example.nexora.model;

import com.mongodb.lang.Nullable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.mapping.MongoId;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Cart {
    @MongoId
    private ObjectId _id;
    private String userId;
    private int productId;
    private int price;
    private int quantity;
    @Nullable
    private int total;
}
