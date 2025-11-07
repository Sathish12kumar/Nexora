package com.example.nexora.service;

import com.example.nexora.model.Products;
import com.example.nexora.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepo repo;

    public Page<Products> getall(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Products addpro(Products products) {
        repo.insert(products);
        return products;
    }

    public Products getproduct(int id) {
        return repo.findByid(id).orElse(null);
    }
}
