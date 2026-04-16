package com.Super.jet.controller;

import com.Super.jet.model.TicketModel;
import com.Super.jet.repo.TicketRepo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/transportation")
public class TicketController {

    TicketRepo ticketRepo;

    public TicketController(TicketRepo ticketRepo) {
        this.ticketRepo = ticketRepo;
    }

    @GetMapping("/tickets")
    public List<TicketModel> getTickets() {
        return ticketRepo.findAll();
    }

    @GetMapping("/ticket/{id}")
    public TicketModel getTicketById(@PathVariable Long id) {
        return ticketRepo.findById(id).orElse(null);
    }

    @PostMapping("/ticket")
    public void addTicket(@RequestBody TicketModel ticketModel) {
        ticketRepo.save(ticketModel);
    }

    @PutMapping("/ticket")
    public void updateTicket(@RequestBody TicketModel ticketModel) {
        ticketRepo.save(ticketModel);
    }

    @DeleteMapping("/ticket/{id}")
    public void deleteTicket(@PathVariable Long id) {
        ticketRepo.deleteById(id);
    }
}

