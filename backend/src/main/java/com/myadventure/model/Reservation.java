package com.myadventure.model;

import com.myadventure.model.enums.ServiceType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "reservations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Reservation {

    @Id
    private String id;

    private String sessionId;

    @Enumerated(EnumType.STRING)
    private ServiceType serviceType;

    private String externalId;
    private String summary;

    @Column(precision = 10, scale = 2)
    private BigDecimal price;

    private String currency;

    private LocalDateTime serviceDateTime;
    private String origin;
    private String destination;
    private String details;

    /** CONFIRMED | CANCELLED */
    private String status;

    private LocalDateTime bookedAt;
}
