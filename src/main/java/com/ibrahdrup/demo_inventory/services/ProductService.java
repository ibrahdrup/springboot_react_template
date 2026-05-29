package com.ibrahdrup.demo_inventory.services;

import com.ibrahdrup.demo_inventory.entity.Product;
import com.ibrahdrup.demo_inventory.entity.stock_movements;
import com.ibrahdrup.demo_inventory.repository.ProductRepository;
import com.ibrahdrup.demo_inventory.repository.StockMovementRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final StockMovementRepository stockMovementRepository;

    public ProductService(ProductRepository productRepository, StockMovementRepository stockMovementRepository) {
        this.productRepository = productRepository;
        this.stockMovementRepository = stockMovementRepository;
    }

    public List<Product> getAll() {
        return productRepository.findAll();
    }

    public Product getById(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public Product save(Product product) {
        return productRepository.save(product);
    }

    public Product update(Long id, Product product) {
        Product existing = getById(id);
        existing.setName(product.getName());
        existing.setPrice(product.getPrice());
        existing.setQuantity(product.getQuantity());
        existing.setCategory(product.getCategory());
        return productRepository.save(existing);
    }

    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    public List<Product> searchByName(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }

    public List<Product> searchByCategory(String category) {
        return productRepository.findByCategoryDescriptionContainingIgnoreCase(category);
    }

    // Stock Management with tracking
    @Transactional
    public Product updateStock(Long id, int amount) {
        Product product = getById(id);
        product.setQuantity(product.getQuantity() + amount);
        
        // Track movement
        stock_movements movement = new stock_movements();
        movement.setProduct(product);
        movement.setDescription("Stock " + (amount > 0 ? "Increased" : "Reduced") + " by " + Math.abs(amount));
        stockMovementRepository.save(movement);

        return productRepository.save(product);
    }

    public List<Product> getLowStock(int threshold) {
        return productRepository.findByQuantityLessThan(threshold);
    }
}
