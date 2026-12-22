package com.iscod.coworkia.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iscod.coworkia.entities.InternalUser;
import com.iscod.coworkia.repositories.InternalUserRepository;

@Service
public class InternalUserService extends BaseService<InternalUser, Long> {
	
	@Autowired
	private InternalUserRepository _internalUserRepository;
	
	public InternalUserService(InternalUserRepository repository) {
        super(repository);
    }

	public Optional<InternalUser> getByEmail(String email) {
		return _internalUserRepository.findByEmail(email);
	}
}
