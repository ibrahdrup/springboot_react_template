package com.ibrahdrup.demo_inventory.repository;


import com.ibrahdrup.demo_inventory.entity.Category;
import com.ibrahdrup.demo_inventory.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category,Long> {

}
