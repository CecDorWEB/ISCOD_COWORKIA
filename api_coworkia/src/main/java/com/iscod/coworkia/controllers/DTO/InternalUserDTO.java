package com.iscod.coworkia.controllers.DTO;

public class InternalUserDTO {
	
	private Long id;
	private String name;
	private String firstname;
	private String email;
	private String role;
	
	public InternalUserDTO(Long id, String name, String firstname, String email, String role) {
		this.id = id;
		this.name = name;
		this.firstname = firstname;
		this.email = email;
		this.role = role;
	}

	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getFirstname() {
		return firstname;
	}
	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}

	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
	}
}

