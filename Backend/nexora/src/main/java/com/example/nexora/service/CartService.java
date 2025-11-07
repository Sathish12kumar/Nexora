package com.example.nexora.service;

import com.example.nexora.model.Cart;
import com.example.nexora.repo.CartRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepo repo;

    public List<Cart> getcarts(Cart cart) {
        return repo.findByUserId(cart.getUserId());
    }

    public ResponseEntity<String> addcart(Cart cart) {
        if (repo.findByProductId(cart.getProductId())==null){
            cart.setTotal(cart.getPrice()* cart.getQuantity());
            repo.insert(cart);
            return ResponseEntity.ok("Cart added!");
        }
        else {
            return ResponseEntity.badRequest().body("Try again later");
        }
    }

    public ResponseEntity<String> deleteCart(int id) {
        Cart cart=repo.findByProductId(id);
        if (cart!=null){
            repo.deleteById(cart.get_id());
            return ResponseEntity.ok("Deleted successfully!");
        }
        else {
            return ResponseEntity.badRequest().body("There is no Cart items!");
        }
    }
}
