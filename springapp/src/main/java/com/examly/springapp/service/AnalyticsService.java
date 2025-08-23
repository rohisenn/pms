package com.examly.springapp.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {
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
