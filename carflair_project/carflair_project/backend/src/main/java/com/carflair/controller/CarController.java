package com.carflair.controller;

import com.carflair.entity.Car;
import com.carflair.repository.CarRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cars")
@CrossOrigin(origins = "http://localhost:3000")
public class CarController {

    private final CarRepository repo;

    public CarController(CarRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/view")
    public List<Car> getAll() {
        return repo.findAll();
    }

    @PostMapping("/add")
    public Car addCar(@RequestBody Car car) {
        return repo.save(car);
    }

    @GetMapping("/{id}")
    public Car get(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }

    @PutMapping("/update/{id}")
    public Car update(@PathVariable Long id, @RequestBody Car details) {
        Car c = repo.findById(id).orElseThrow();
        c.setModel(details.getModel());
        c.setRegNumber(details.getRegNumber());
        c.setPricePerDay(details.getPricePerDay());
        c.setAvailability(details.getAvailability());
        c.setImageUrl(details.getImageUrl());
        return repo.save(c);
    }

    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        repo.deleteById(id);
        return "Deleted";
    }
}