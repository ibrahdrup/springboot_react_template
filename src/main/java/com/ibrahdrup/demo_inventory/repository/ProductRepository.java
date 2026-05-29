package com.ibrahdrup.demo_inventory.repository;

import com.ibrahdrup.demo_inventory.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findByCategoryDescriptionContainingIgnoreCase(String category);
    List<Product> findByQuantityLessThan(int threshold);
}
