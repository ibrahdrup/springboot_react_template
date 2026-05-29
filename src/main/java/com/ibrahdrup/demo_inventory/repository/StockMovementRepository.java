package com.ibrahdrup.demo_inventory.repository;


import com.ibrahdrup.demo_inventory.entity.User;
import com.ibrahdrup.demo_inventory.entity.stock_movements;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockMovementRepository extends JpaRepository<stock_movements,Long> {

}
