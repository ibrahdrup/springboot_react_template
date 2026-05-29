package com.ibrahdrup.demo_inventory.repository;


import com.ibrahdrup.demo_inventory.entity.Role;
import com.ibrahdrup.demo_inventory.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role,Long> {

}
