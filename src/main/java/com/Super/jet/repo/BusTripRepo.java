package com.Super.jet.repo;

import com.Super.jet.model.BusTripModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BusTripRepo extends JpaRepository<BusTripModel, Long> {
}
