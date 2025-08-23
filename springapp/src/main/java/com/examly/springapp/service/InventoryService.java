package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Inventory;
import com.examly.springapp.repository.InventoryRepository;

@Service
public class InventoryService {
    @Autowired private InventoryRepository inventoryRepo;

    public List<Inventory> getAllInventory() {
        return inventoryRepo.findAll();
    }

    public Optional<Inventory> getInventoryById(Long id) {
        return inventoryRepo.findById(id);
    }

    public Inventory adjustInventory(Long id, int amount) {
        Inventory inv = inventoryRepo.findById(id).orElseThrow();
        inv.setStockLevel(inv.getStockLevel() + amount);
        return inventoryRepo.save(inv);
    }
}
