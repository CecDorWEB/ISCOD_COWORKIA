package com.iscod.coworkia.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iscod.coworkia.services.JwtService;

@RestController
@RequestMapping("api/public")
public class PublicController {
	
	@Autowired
	private JwtService jwtService;

	@PostMapping("/login")
	public String login(Authentication authentication) {
		return jwtService.generateToken(authentication);
	}
}
