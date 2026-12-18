package com.iscod.coworkia.services.DTO;

import java.time.LocalDate;
import java.time.LocalDateTime;

public interface ReservationDTO {
    Long getId();
    LocalDate getReservationDay();
    Long getInternalUserId();
    Long getSiteId();
    Long getZoneId();
    Long getPostId();
}