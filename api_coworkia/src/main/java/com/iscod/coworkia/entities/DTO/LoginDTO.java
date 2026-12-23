package com.iscod.coworkia.entities.DTO;

public class LoginDTO {
	private String identifiant;
	private String password;
	
	public LoginDTO(String identifiant, String password) {
		this.identifiant = identifiant;
		this.password = password;
	}
	
	public String getIdentifiant() {
		return identifiant;
	}
	public void setIdentifiant(String identifiant) {
		this.identifiant = identifiant;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	
}
