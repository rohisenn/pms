package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics/products")
public class AnalyticsController {
    @GetMapping("/monthly")
    public Map<String, Object> getMonthlyProductAnalytics() {
        // Dummy data for demo
        return Map.of(
            "totalProducts", 100,
            "totalCategories", 10,
            "inventoryValue", 50000,
            "monthlyRegistrations", List.of(10, 20, 30, 40)
        );
    }
}
