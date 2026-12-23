package com.iscod.coworkia.entities.DTO;

public record LoginResponseDTO(
		Long id,
	String token,
    String name,
    String firstname,
    String email,
    String role) {
}
