package com.example.nexora.controller;

import com.example.nexora.model.Products;
import com.example.nexora.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
//@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService service;

    @GetMapping("/pro")
    public Page<Products> getall( Pageable pageable){
        return service.getall(pageable);
    }

    @GetMapping("/pro/{id}")
//    @CrossOrigin(origins = "*")
    public Products getproduct(@PathVariable int id){
        return service.getproduct(id);
    }
}
