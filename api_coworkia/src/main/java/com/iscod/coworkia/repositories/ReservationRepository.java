package com.iscod.coworkia.repositories;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.iscod.coworkia.entities.Reservation;
import com.iscod.coworkia.entities.DTO.ReservationDTO;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long>{

	@Query(value = ""
			+ "WITH RECURSIVE reservation_days("
			+ "reservation_id, reservation_day, last_day, internal_user_id, site_id, zone_id, post_id "
			+ ") AS ("
			+ "    SELECT"
			+ "        r.ID AS reservation_id,"
			+ "        CASE"
			+ "            WHEN CAST(r.STARTING_DATE AS DATE) < CAST(:startingDate AS DATE)"
			+ "                THEN CAST(:startingDate AS DATE)"
			+ "            ELSE CAST(r.STARTING_DATE AS DATE)"
			+ "        END AS reservation_day,"
			+ "        CASE"
			+ "            WHEN CAST(r.ENDING_DATE AS DATE) > CAST(:endingDate AS DATE)"
			+ "                THEN CAST(:endingDate AS DATE)"
			+ "            ELSE CAST(r.ENDING_DATE AS DATE)"
			+ "        END AS last_day,"
			+ "        r.INTERNAL_USER_ID,"
			+ "        s.ID AS site_id,"
			+ "        z.ID AS zone_id,"
			+ "        p.ID AS post_id"
			+ "    FROM RESERVATION r"
			+ "    INNER JOIN POST p ON p.ID = r.POST_ID"
			+ "    INNER JOIN ZONE z ON z.ID = p.ZONE_ID"
			+ "    INNER JOIN SITE s ON s.ID = z.SITE_ID"
			+ "    WHERE (:siteId IS NULL OR s.ID = :siteId)"
			+ "      AND (:zoneId IS NULL OR z.ID = :zoneId)"
			+ "      AND (:postId IS NULL OR p.ID = :postId)"
			+ ""
			+ "      AND r.STARTING_DATE < DATEADD("
			+ "          'DAY',"
			+ "          1,"
			+ "          CAST(:endingDate AS DATE)"
			+ "      )"
			+ "      AND r.ENDING_DATE >= CAST(:startingDate AS DATE)"
			+ ""
			+ "    UNION ALL "
			+ ""
			+ "    SELECT"
			+ "        reservation_id,"
			+ "        DATEADD('DAY', 1, reservation_day),"
			+ "        last_day,"
			+ "        internal_user_id,"
			+ "        site_id,"
			+ "        zone_id,"
			+ "        post_id"
			+ "    FROM reservation_days"
			+ "    WHERE reservation_day < last_day "
			+ ")"
			+ "SELECT"
			+ "    reservation_id AS id,"
			+ "    reservation_day,"
			+ "    internal_user_id,"
			+ "    site_id,"
			+ "    zone_id,"
			+ "    post_id "
			+ "FROM reservation_days "
			+ "ORDER BY reservation_day, reservation_id"
			,nativeQuery = true)
	List<ReservationDTO>  getReservationByDay(
			@Param("startingDate") LocalDate startedDate,
			@Param("endingDate") LocalDate endingDate,
			@Param("siteId") Long siteId,
			@Param("zoneId") Long zoneId,
			@Param("postId") Long postId
	);
}
