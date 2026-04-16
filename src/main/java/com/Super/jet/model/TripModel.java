package com.Super.jet.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

@Entity
@Table(name = "Trip")
@Data
@NoArgsConstructor
public class TripModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    String from_location ;
    String to_location ;

    @Temporal(TemporalType.TIMESTAMP)
    private Date arrival_time;

}