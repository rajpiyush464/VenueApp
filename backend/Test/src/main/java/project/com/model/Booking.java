 package project.com.model;

import javax.persistence.*;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="venue_id", nullable=false)
    private Venue venue;

    @ManyToOne
    @JoinColumn(name="user_id", nullable=false)
    private User user;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime startDatetime;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime endDatetime;
    private Integer capacityRequired;

    @Column(nullable=false)
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED, CANCELLED

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

    // getters and setters
    public Long getId(){return id;}
    public void setId(Long id){this.id = id;}
    public Venue getVenue(){return venue;}
    public void setVenue(Venue venue){this.venue = venue;}
    public User getUser(){return user;}
    public void setUser(User user){this.user = user;}
    public LocalDateTime getStartDatetime(){return startDatetime;}
    public void setStartDatetime(LocalDateTime startDatetime){this.startDatetime = startDatetime;}
    public LocalDateTime getEndDatetime(){return endDatetime;}
    public void setEndDatetime(LocalDateTime endDatetime){this.endDatetime = endDatetime;}
    public Integer getCapacityRequired(){return capacityRequired;}
    public void setCapacityRequired(Integer capacityRequired){this.capacityRequired = capacityRequired;}
    public String getStatus(){return status;}
    public void setStatus(String status){this.status = status;}
    public LocalDateTime getCreatedAt(){return createdAt;}
    public void setCreatedAt(LocalDateTime createdAt){this.createdAt = createdAt;}
    public LocalDateTime getUpdatedAt(){return updatedAt;}
    public void setUpdatedAt(LocalDateTime updatedAt){this.updatedAt = updatedAt;}
	public Booking(Long id, Venue venue, User user, LocalDateTime startDatetime, LocalDateTime endDatetime,
			Integer capacityRequired, String status, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.venue = venue;
		this.user = user;
		this.startDatetime = startDatetime;
		this.endDatetime = endDatetime;
		this.capacityRequired = capacityRequired;
		this.status = status;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}
	public Booking() {
		super();
		// TODO Auto-generated constructor stub
	}
    
}