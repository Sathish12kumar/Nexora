package com.example.nexora.repo;

import com.example.nexora.model.Products;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProductRepo extends MongoRepository<Products,Integer> {

    Page<Products> findAll(Pageable pageable);

    Optional<Products> findByid(int id);

}
