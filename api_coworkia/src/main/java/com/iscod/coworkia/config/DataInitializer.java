package com.iscod.coworkia.config;

import com.iscod.coworkia.services.ReservationService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.iscod.coworkia.controllers.InternalUserController;
import com.iscod.coworkia.controllers.PostController;
import com.iscod.coworkia.controllers.ZoneController;
import com.iscod.coworkia.entities.InternalUser;
import com.iscod.coworkia.entities.Post;
import com.iscod.coworkia.entities.Reservation;
import com.iscod.coworkia.entities.Zone;
import com.iscod.coworkia.services.PostService;

@Component 
public class DataInitializer implements CommandLineRunner {

	private final ReservationService reservationService;

	@Autowired
    private PostService postService;
	
	@Autowired
	private ZoneController zoneController;
	
	@Autowired
	private PostController postController;
	
	@Autowired
	private InternalUserController userController;

	DataInitializer(ReservationService reservationService) {
		this.reservationService = reservationService;
	}

    @Override
    public void run(String... args) {

    	//Création des postes par zone
    	List<Zone> zones = zoneController.getAll();
    	int [] nbPost = {20,20,15,15,10,10,5,5};
    	
        for (int i = 0; i < zones.size(); i++) {
        	
        	int nbPostAcréer = nbPost[i];
        			
        	for (int j=1; j<= nbPostAcréer ;j++) {
        		 Post post = new Post();
        		 
                 post.setCode(zones.get(i).getAcronyme()+'-'+ String.format("%02d", j));
                 post.setZone(zones.get(i));

                 postService.save(post);
        	}
        }
        
        //Création des réservations par défaut
        List<Post> posts = postController.getAll();
        List<InternalUser> users = userController.getAll();
        
        //Création réservation aléatoire : 
        
        int [] nbReservation = {15, 12, 31, 20};
        int [] mois = {12,1,2,3};
        
        for (int i = 0; i < 4; i++) {
        	int nbReservationACréer = nbReservation[i];
        	int moisResa = mois[i];
        	int anneeResa = moisResa == 12 ? 2026 : 2027;
        	
        	for (int j=1; j<= nbReservationACréer ;j++) {
        		int jourDebut = ThreadLocalRandom.current().nextInt(1, 16);
            	int jourFin = moisResa == 2 ? ThreadLocalRandom.current().nextInt(16, 28) : ThreadLocalRandom.current().nextInt(16, 31);
            	
            	Reservation reservation = new Reservation();
	        	reservation.setStartingDateTime(LocalDateTime.of(anneeResa, moisResa, jourDebut, 8, 0));
	            reservation.setEndingDateTime(LocalDateTime.of(anneeResa, moisResa, jourFin, 18, 0));
	            reservation.setPost(posts.get(ThreadLocalRandom.current().nextInt(0, 99)));   
	            reservation.setUser(users.get(ThreadLocalRandom.current().nextInt(0, 3)));      
	            reservationService.save(reservation);
        	}
        }
    }
}