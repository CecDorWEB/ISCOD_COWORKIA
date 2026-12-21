package com.iscod.coworkia.controllers;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.iscod.coworkia.controllers.DTO.ReservationCreateDTO;
import com.iscod.coworkia.controllers.DTO.ReservationSearchDTO;
import com.iscod.coworkia.entities.InternalUser;
import com.iscod.coworkia.entities.Post;
import com.iscod.coworkia.entities.Reservation;
import com.iscod.coworkia.services.InternalUserService;
import com.iscod.coworkia.services.PostService;
import com.iscod.coworkia.services.ReservationService;
import com.iscod.coworkia.services.DTO.ReservationDTO;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

	@Autowired
	private ReservationService reservationService;

	@Autowired
	private PostService postService;
	
	@Autowired
	private InternalUserService internalUserService;
	
	@GetMapping("")
	@ResponseStatus(code = HttpStatus.OK)
	public List<Reservation> getAll(){
		return reservationService.getList();
	}
	
	@GetMapping("/{id}")
	@ResponseStatus(code = HttpStatus.OK)
	public Reservation getById(@PathVariable("id") Long id){
		return reservationService.getById(id);
	}
	
	@PostMapping("/consult")
	@ResponseStatus(code = HttpStatus.OK)
	public List<ReservationDTO> getByDay(@RequestBody ReservationSearchDTO search){
		return reservationService.getByDay(search);
	}
	
	@PostMapping("")
	@ResponseStatus(code = HttpStatus.CREATED)
	public Long saveReservation(@RequestBody ReservationCreateDTO reservation) {
		
		System.out.println("ICi !!!!!!!!!!!!!" + reservation.getStartingDate());
		System.out.println("!!!!!!!!!!!!ICi !!!!!!!!!!!!!" + reservation.getEndingDate());
		
		Post post = postService.getById(reservation.getPostId());
		InternalUser user = internalUserService.getById(reservation.getUserId());
		LocalDateTime startingDate = reservation.getStartingDate();
		LocalDateTime endingDate = reservation.getEndingDate();
		
		Reservation resa = new Reservation(
			startingDate,
			endingDate,
			user,
			post
		);
		
		System.out.println("Date fin DTO : " + reservation.getEndingDate());
		System.out.println("Date fin entité : " + resa.getEndingDate());
		
		return reservationService.save(resa).getId();
	}
	
	@DeleteMapping("/{id}")
	public void deleteReservation(@PathVariable("id") Long id) {
		
		reservationService.getById(id);
		
		reservationService.delete(id);
	}
}
