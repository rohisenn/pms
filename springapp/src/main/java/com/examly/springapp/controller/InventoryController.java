package com.examly.springapp.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Inventory;
import com.examly.springapp.repository.InventoryRepository;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {
    @Autowired private InventoryRepository inventoryRepo;

    @PutMapping("/{id}")
    public Inventory adjustInventory(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Inventory inv = inventoryRepo.findById(id).orElseThrow();
        int amount = body.getOrDefault("amount", 0);
        inv.setStockLevel(inv.getStockLevel() + amount);
        return inventoryRepo.save(inv);
    }
}
