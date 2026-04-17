package com.Super.jet.controller;

import com.Super.jet.model.BusModel;
import com.Super.jet.model.BusTripModel;
import com.Super.jet.model.TripModel;
import com.Super.jet.service.TransportationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/transportation")
public class TransportationController {

    private final TransportationService service;

    public TransportationController(TransportationService service) {
        this.service = service;
    }

    @GetMapping("/buses")
    public List<BusModel> getBuses() {
        return service.getAllBuses();
    }

    @GetMapping("/bus/{id}")
    public BusModel getBusById(@PathVariable Long id) {
        return service.getBusById(id);
    }

    @PostMapping("/bus")
    public void addBus(@RequestBody BusModel bus) {
        service.addBus(bus);
    }

    @PutMapping("/bus")
    public void updateBus(@RequestBody BusModel bus) {
        service.updateBus(bus);
    }

    @DeleteMapping("/bus/{id}")
    public void deleteBus(@PathVariable long id) {
        service.deleteBus(id);
    }

    @GetMapping("/trips")
    public List<TripModel> getTrips() {
        return service.getAllTrips();
    }

    @PostMapping("/trip")
    public void addTrip(@RequestBody TripModel trip) {
        service.addTrip(trip);
    }

    @PutMapping("/trip")
    public void updateTrip(@RequestBody TripModel trip) {
        service.updateTrip(trip);
    }

    @DeleteMapping("/trip/{id}")
    public void deleteTrip(@PathVariable long id) {
        service.deleteTrip(id);
    }

    @GetMapping("/routes")
    public List<BusTripModel> getAllRoutes() {
        return service.getAllRoutes();
    }

    @PostMapping("/route")
    public void addRoute(@RequestBody BusTripModel route) {
        service.addRoute(route);
    }

    @PutMapping("/route")
    public void updateRoute(@RequestBody BusTripModel route) {
        service.updateRoute(route);
    }

    @DeleteMapping("/route/{id}")
    public void deleteRoute(@PathVariable long id) {
        service.deleteRoute(id);
    }
}


