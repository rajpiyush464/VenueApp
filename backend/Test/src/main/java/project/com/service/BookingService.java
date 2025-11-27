 package project.com.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import project.com.model.Booking;
import project.com.model.User;
import project.com.model.Venue;
import project.com.repository.BookingRepository;
import project.com.repository.UserRepository;
import project.com.repository.VenueRepository;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private VenueRepository venueRepository;

    @Autowired
    private UserRepository userRepository;

    // ------------------ CREATE BOOKING ------------------
    public Booking createBooking(Long userId, Long venueId,
                                 LocalDateTime start, LocalDateTime end,
                                 Integer capacityRequired) {

        // Time validation
        if (start.isAfter(end) || start.equals(end)) {
            throw new IllegalArgumentException("Start must be before end");
        }

        // Business hours check 9 AM – 6 PM
        LocalTime s = start.toLocalTime();
        LocalTime e = end.toLocalTime();
        if (s.isBefore(LocalTime.of(9, 0)) || e.isAfter(LocalTime.of(18, 0))) {
            throw new IllegalArgumentException("Bookings allowed only between 09:00 and 18:00");
        }

        // Fetch venue
        Venue venue = venueRepository.findById(venueId)
                .orElseThrow(() -> new IllegalArgumentException("Venue not found"));

        // Check overlapping approved bookings
        List<Booking> overlaps =
                bookingRepository.findOverlappingApprovedBookings(venueId, start, end);
        if (!overlaps.isEmpty()) {
            throw new IllegalArgumentException("Venue not available for selected time");
        }

        // Fetch user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        // Create booking
        Booking b = new Booking();
        b.setUser(user);
        b.setVenue(venue);
        b.setStartDatetime(start);
        b.setEndDatetime(end);
        b.setCapacityRequired(capacityRequired);
        b.setStatus("PENDING");
        b.setUpdatedAt(LocalDateTime.now());

        return bookingRepository.save(b);
    }

    // ------------------ GET BOOKINGS ------------------
    public List<Booking> getBookingsForUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getPendingBookings() {
        return bookingRepository.findByStatus("PENDING");
    }

    // ------------------ APPROVE BOOKING ------------------
    public Booking approveBooking(Long bookingId) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        // Check overlapping approved bookings again
        List<Booking> overlaps =
                bookingRepository.findOverlappingApprovedBookings(
                        b.getVenue().getId(),
                        b.getStartDatetime(),
                        b.getEndDatetime()
                );
        if (!overlaps.isEmpty()) {
            throw new IllegalArgumentException("Time slot already booked");
        }

        b.setStatus("APPROVED");
        b.setUpdatedAt(LocalDateTime.now());
        return bookingRepository.save(b);
    }

    // ------------------ REJECT BOOKING ------------------
    public Booking rejectBooking(Long bookingId) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        b.setStatus("REJECTED");
        b.setUpdatedAt(LocalDateTime.now());
        return bookingRepository.save(b);
    }

    // ------------------ CANCEL BOOKING ------------------
    public void cancelBooking(Long userId, Long bookingId) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        if (!b.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException("Not authorized");
        }

        b.setStatus("CANCELLED");
        b.setUpdatedAt(LocalDateTime.now());
        bookingRepository.save(b);
    }

    // ------------------ UPDATE STATUS GENERIC ------------------
    public void updateBookingStatus(Long bookingId, String status) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        b.setStatus(status.toUpperCase());
        b.setUpdatedAt(LocalDateTime.now());
        bookingRepository.save(b);
    }

public void updateBooking(Long id, Booking updatedBooking) {
    Booking existing = bookingRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Booking not found"));

    existing.setStartDatetime(updatedBooking.getStartDatetime());
    existing.setEndDatetime(updatedBooking.getEndDatetime());
    existing.setCapacityRequired(updatedBooking.getCapacityRequired());

    bookingRepository.save(existing);
}

public Booking getBookingById(Long id) {
    return bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
}

}