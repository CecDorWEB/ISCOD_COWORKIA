package com.iscod.coworkia.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iscod.coworkia.entities.InternalUser;

@Repository
public interface InternalUserRepository extends JpaRepository<InternalUser, Long> {

	Optional<InternalUser> findByEmail(String email);

}
