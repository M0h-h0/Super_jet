package com.Super.jet.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Employee")
@Data
public class EmployeeModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    String employee_name;
    String role;


    public EmployeeModel() {
    }
    public EmployeeModel(Object o) {
    }
}

