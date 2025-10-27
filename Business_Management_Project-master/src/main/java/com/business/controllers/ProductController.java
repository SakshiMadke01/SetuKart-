package com.business.controllers;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import com.business.entities.Product;

import com.business.services.ProductServices;



@RestController

@RequestMapping("/api/products")

@CrossOrigin(origins = "http://localhost:3000")

public class ProductController {



    @Autowired

    private ProductServices productServices;



    @GetMapping

    public List<Product> getAllProducts() {

        return productServices.getAllProducts();

    }



    @PostMapping

    public String addProduct(@RequestBody Product product) {

        productServices.addProduct(product);

        return "Product added successfully";

    }



    @GetMapping("/{id}")

    public Product getProductById(@PathVariable int id) {

        return productServices.getProduct(id);

    }



    @GetMapping("/search/{name}")

    public Product getProductByName(@PathVariable String name) {

        return productServices.getProductByName(name);

    }



    @PutMapping("/{id}")

    public String updateProduct(@PathVariable int id, @RequestBody Product product) {

        productServices.updateproduct(product, id);

        return "Product updated successfully";

    }



    @DeleteMapping("/{id}")

    public String deleteProduct(@PathVariable int id) {

        productServices.deleteProduct(id);

        return "Product deleted successfully";

    }

}