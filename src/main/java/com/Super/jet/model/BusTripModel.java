package com.Super.jet.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Entity
@Table(name = "bustrip")
@Data
@NoArgsConstructor
public class BusTripModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int bus_id;
    private int trip_id;
    Date arrival_date ;

}