package com.iscod.coworkia.services;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.iscod.coworkia.entities.InternalUser;
import com.iscod.coworkia.entities.Role;
import com.iscod.coworkia.repositories.InternalUserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService{
	
	@Autowired
	private InternalUserRepository _internalUserRepository;

	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		
		Optional<InternalUser> optUser = _internalUserRepository.findByEmail(email);

		if(optUser.isEmpty()) {
			throw new UsernameNotFoundException("Utilisateur inexistant.");
		}

		InternalUser user = optUser.get();

		UserDetails userDetails = new User(user.getEmail(), user.getPassword(), buildGrantedAuthorities(user.getRole()));

		return userDetails;
	}
	
	private List<GrantedAuthority> buildGrantedAuthorities(Role role) {
		List<GrantedAuthority> authorities = new ArrayList<>();
		authorities.add(new SimpleGrantedAuthority("ROLE_"+role.getName()));
		return authorities;
	}

}
