package com.Super.jet.service;

import com.Super.jet.model.BusModel;
import com.Super.jet.model.BusTripModel;
import com.Super.jet.model.TripModel;
import com.Super.jet.repo.BusRepo;
import com.Super.jet.repo.BusTripRepo;
import com.Super.jet.repo.TripRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransportationService {

    private final BusRepo busRepo;
    private final TripRepo tripRepo;
    private final BusTripRepo routeRepo;

    public TransportationService(BusRepo busRepo, TripRepo tripRepo, BusTripRepo routeRepo) {
        this.busRepo = busRepo;
        this.tripRepo = tripRepo;
        this.routeRepo = routeRepo;
    }

    public List<BusModel> getAllBuses() {
        return busRepo.findAll();
    }
    public BusModel getBusById(Long id) {
        return  busRepo.findById(id).orElse(null);
    }

    public void addBus(BusModel bus) {
        busRepo.save(bus);
    }

    public void updateBus(BusModel bus) {
        busRepo.save(bus);
    }

    public void deleteBus(long id) {
        busRepo.deleteById(id);
    }

    public List<TripModel> getAllTrips() {
        return tripRepo.findAll();
    }

    public void addTrip(TripModel trip) {
        tripRepo.save(trip);
    }

    public void updateTrip(TripModel trip) {
        tripRepo.save(trip);
    }

    public void deleteTrip(long id) {
        tripRepo.deleteById(id);
    }

    public List<BusTripModel> getAllRoutes() {
        return routeRepo.findAll();
    }

    public void addRoute(BusTripModel route) {
        routeRepo.save(route);
    }

    public void updateRoute(BusTripModel route) {
        routeRepo.save(route);
    }

    public void deleteRoute(long id) {
        routeRepo.deleteById(id);
    }
}


