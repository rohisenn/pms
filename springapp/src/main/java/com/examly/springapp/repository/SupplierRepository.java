package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Supplier;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {
}
