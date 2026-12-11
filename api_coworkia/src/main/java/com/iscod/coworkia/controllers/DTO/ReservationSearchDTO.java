package com.iscod.coworkia.controllers.DTO;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class ReservationSearchDTO {
		private LocalDate startingDate;
	    private LocalDate endingDate;
	    private Long siteId;
	    private Long zoneId;
	    private Long postId;
	    
		public LocalDate getStartingDate() {
			return startingDate;
		}
		public void setStartingDate(LocalDate startingDate) {
			this.startingDate = startingDate;
		}
		public LocalDate getEndingDate() {
			return endingDate;
		}
		public void setEndingDate(LocalDate endingDate) {
			this.endingDate = endingDate;
		}
		public Long getSiteId() {
			return siteId;
		}
		public void setSiteId(Long siteId) {
			this.siteId = siteId;
		}
		public Long getZoneId() {
			return zoneId;
		}
		public void setZoneId(Long zoneId) {
			this.zoneId = zoneId;
		}
		public Long getPostId() {
			return postId;
		}
		public void setPostId(Long postId) {
			this.postId = postId;
		}
}

