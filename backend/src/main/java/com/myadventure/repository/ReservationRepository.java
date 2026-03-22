package com.myadventure.repository;

import com.myadventure.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, String> {

    List<Reservation> findBySessionIdAndStatusNot(String sessionId, String status);
}
