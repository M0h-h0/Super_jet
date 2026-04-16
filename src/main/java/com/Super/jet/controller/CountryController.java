package com.Super.jet.controller;

import com.Super.jet.model.CountryModel;
import com.Super.jet.repo.CountryRepo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/transportation")
public class CountryController {

    private final CountryRepo countryRepo;

    public CountryController(CountryRepo countryRepo) {
        this.countryRepo = countryRepo;
    }

    @GetMapping("/countries")
    public List<CountryModel> getCountries() {
        return countryRepo.findAll();
    }

    @GetMapping("/country/{id}")
    public CountryModel getCountryById(@PathVariable Long id) {
        return countryRepo.findById(id).orElse(new CountryModel(null));
    }

    @PostMapping("/country")
    public void addCountry(@RequestBody CountryModel countryModel) {
        countryRepo.save(countryModel);
    }

    @PutMapping("/country")
    public void updateCountry(@RequestBody CountryModel countryModel) {
        countryRepo.save(countryModel);
    }

    @DeleteMapping("/country/{id}")
    public void deleteCountry(@PathVariable Long id) {
        countryRepo.deleteById(id);
    }
}

