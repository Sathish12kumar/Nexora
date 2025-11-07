package com.example.nexora.controller;

import com.example.nexora.model.Cart;
import com.example.nexora.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CartController {

    @Autowired
    private CartService service;

    @GetMapping("cart")
    public List<Cart> getcart(@RequestBody Cart cart){
        return service.getcarts(cart);
    }

    @PostMapping("cart")
    public ResponseEntity<String> addCart(@RequestBody Cart cart){
        return service.addcart(cart);
    }

    @DeleteMapping("cart/{id}")
    public ResponseEntity<String> deleteCart(@PathVariable int id){
        return service.deleteCart(id);
    }
}
