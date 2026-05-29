package com.ibrahdrup.demo_inventory.configuration;

import com.ibrahdrup.demo_inventory.entity.Role;
import com.ibrahdrup.demo_inventory.entity.User;
import com.ibrahdrup.demo_inventory.entity.Category;
import com.ibrahdrup.demo_inventory.repository.RoleRepository;
import com.ibrahdrup.demo_inventory.repository.UserRepository;
import com.ibrahdrup.demo_inventory.repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(RoleRepository roleRepo, UserRepository userRepo, CategoryRepository catRepo) {
        return args -> {
            if (roleRepo.count() == 0) {
                Role adminRole = new Role();
                adminRole.setDescription("ADMIN");
                roleRepo.save(adminRole);

                Role managerRole = new Role();
                managerRole.setDescription("STORE_MANAGER");
                roleRepo.save(managerRole);

                User admin = new User();
                admin.setUsername("admin");
                admin.setPassword("admin123");
                admin.setRole(adminRole);
                userRepo.save(admin);
                
                Category electronics = new Category();
                electronics.setDescription("Electronics");
                catRepo.save(electronics);
                
                Category groceries = new Category();
                groceries.setDescription("Groceries");
                catRepo.save(groceries);
            }
        };
    }
}
