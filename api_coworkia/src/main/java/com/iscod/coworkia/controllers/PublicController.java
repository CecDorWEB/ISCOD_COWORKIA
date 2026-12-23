package com.iscod.coworkia.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iscod.coworkia.entities.InternalUser;
import com.iscod.coworkia.entities.DTO.LoginDTO;
import com.iscod.coworkia.entities.DTO.LoginResponseDTO;
import com.iscod.coworkia.repositories.InternalUserRepository;
import com.iscod.coworkia.services.JwtService;

@RestController
@RequestMapping("api/public")
public class PublicController {
	
	@Autowired
	private JwtService jwtService;
	
	@Autowired
	private AuthenticationManager authenticationManager;
	
	@Autowired
	private InternalUserRepository internalUserRepository;

	@PostMapping("/login")
	public LoginResponseDTO login(@RequestBody LoginDTO login) {

	    Authentication authentication = authenticationManager.authenticate(
	        new UsernamePasswordAuthenticationToken(login.getIdentifiant(), login.getPassword())
	    );

	    String token = jwtService.generateToken(authentication);
	    
	    InternalUser user = internalUserRepository
	            .findByEmail(login.getIdentifiant())
	            .orElseThrow();
	    
	    return new LoginResponseDTO(
	    		user.getId(),
	            token,
	            user.getName(),
	            user.getFirstname(),
	            user.getEmail(),
	            user.getRole().getName()
	        );
	}
}
