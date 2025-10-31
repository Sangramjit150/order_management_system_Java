package com.example.demo.repository;

import com.example.demo.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // Find customer by email
    Optional<Customer> findByEmail(String email);

    // Find customers by name (case-insensitive search)
    List<Customer> findByNameContainingIgnoreCase(String name);

    // Find customers by phone number
//    List<Customer> findByPhone(String phone);
//
//    // Custom query to find customers with orders
//    @Query("SELECT DISTINCT c FROM Customer c JOIN c.orders o")
//    List<Customer> findCustomersWithOrders();
//
//    // Custom query to count customers by city/address pattern
//    @Query("SELECT COUNT(c) FROM Customer c WHERE c.address LIKE %:city%")
//    Long countByCity(@Param("city") String city);
//
//    // Find customers with no orders
//    @Query("SELECT c FROM Customer c WHERE c.orders IS EMPTY")
//    List<Customer> findCustomersWithoutOrders();
//
//    // Search customers by multiple fields
//    @Query("SELECT c FROM Customer c WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(c.email) LIKE LOWER(CONCAT('%', :keyword, '%'))")
//    List<Customer> searchCustomers(@Param("keyword") String keyword);
}