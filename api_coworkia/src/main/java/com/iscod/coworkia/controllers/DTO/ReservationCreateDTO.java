package com.iscod.coworkia.controllers.DTO;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;

public class ReservationCreateDTO {
	
	@JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
	private LocalDateTime startingDate;
	
	@JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime endingDate;
	
    private Long postId;
    private Long userId;
    
	public LocalDateTime getStartingDate() {
		return startingDate;
	}
	public void setStartingDate(LocalDateTime startingDate) {
		this.startingDate = startingDate;
	}
	public LocalDateTime getEndingDate() {
		return endingDate;
	}
	public void setEndingDate(LocalDateTime endingDate) {
		this.endingDate = endingDate;
	}
	public Long getPostId() {
		return postId;
	}
	public void setPostId(Long postId) {
		this.postId = postId;
	}
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}
    

}
