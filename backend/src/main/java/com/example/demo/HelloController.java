package com.example.demo;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")

@RestController
@RequestMapping("/api")
public class HelloController {
    @GetMapping("/hello")
    public String hello() {
        return "Hello from backend.";
    }

    @GetMapping("/test1")
    public String test() {
        return "Test One Here.";
    }
    @GetMapping("/img")
    public String img() {
        return "https://i.redd.it/ewqb9gi3owce1.jpeg";
    }
}
