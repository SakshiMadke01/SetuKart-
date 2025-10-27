package com.business.services;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Component;

import com.business.entities.Product;

import com.business.repositories.ProductRepository;



@Component

public class ProductServices {



    @Autowired

    private ProductRepository productRepository;



    public void addProduct(Product p) {

        this.productRepository.save(p);

    }



    public List<Product> getAllProducts() {

        return (List<Product>) this.productRepository.findAll();

    }



    public Product getProduct(int id) {

        return this.productRepository.findById(id).orElse(null);

    }



    public void updateproduct(Product p, int id) {

        p.setPid(id);

        this.productRepository.save(p);

    }



    public void deleteProduct(int id) {

        this.productRepository.deleteById(id);

    }



    public Product getProductByName(String name) {

        return this.productRepository.findByPname(name);

    }

}