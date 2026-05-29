package com.ibrahdrup.demo_inventory.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Setter
@Getter
public class Product {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    private Long id;

    private int quantity;

    private double price;

    private String name;


    @OneToOne
    private Category category;


   @ManyToOne
    private Store store;

}
