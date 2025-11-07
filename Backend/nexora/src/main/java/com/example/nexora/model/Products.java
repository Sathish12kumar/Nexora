package com.example.nexora.model;

import lombok.Data;
import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.MongoId;

import java.lang.reflect.Array;
import java.util.Arrays;
import java.util.List;

@Data
@Document(collection = "products")
public class Products {
    @MongoId
    private ObjectId _id;
    private int id;
    private String name;
    private int priceINR;
    private List<String> images;
    private String description;
    private String category;
    private int stock;
}
