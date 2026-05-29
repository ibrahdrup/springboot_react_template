package com.ibrahdrup.demo_inventory.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Setter
@Getter
public class stock_movements {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    private Long id;

    private String description;


    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;
}
