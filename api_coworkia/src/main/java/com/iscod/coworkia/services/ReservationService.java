package com.iscod.coworkia.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Service;

import com.iscod.coworkia.controllers.DTO.ReservationSearchDTO;
import com.iscod.coworkia.entities.Reservation;
import com.iscod.coworkia.repositories.ReservationRepository;
import com.iscod.coworkia.services.DTO.ReservationDTO;

@Service
public class ReservationService extends BaseService<Reservation, Long> {
	
	@Autowired
	private ReservationRepository _reservationRepository;

	protected ReservationService(JpaRepository<Reservation, Long> repository) {
		super(repository);
	}

	public List<ReservationDTO> getByDay(ReservationSearchDTO search) {
		return _reservationRepository.getReservationByDay(
				search.getStartingDate(),
				search.getEndingDate(),
				search.getSiteId(),
				search.getZoneId(),
	            search.getPostId()
	            );
	}

}
