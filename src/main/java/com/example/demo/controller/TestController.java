package com.example.demo.controller;



import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello World! Spring Boot is working!";
    }

    @GetMapping("/api/test")
    public String apiTest() {
        return "API endpoint is working!";
    }
}