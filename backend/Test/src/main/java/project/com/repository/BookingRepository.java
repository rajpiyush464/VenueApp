  package project.com.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import project.com.model.Booking;

import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // All bookings for a user
    List<Booking> findByUserId(Long userId);

    // Find all pending bookings
    List<Booking> findByStatus(String status);

    // Check overlapping approved bookings for a venue
    @Query("SELECT b FROM Booking b " +
           "WHERE b.venue.id = :venueId " +
           "AND b.status = 'APPROVED' " +
           "AND :start < b.endDatetime " +
           "AND :end > b.startDatetime")
    List<Booking> findOverlappingApprovedBookings(
            @Param("venueId") Long venueId,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
}