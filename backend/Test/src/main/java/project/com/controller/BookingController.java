package project.com.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import project.com.model.Booking;
import project.com.service.BookingService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // ---------------- CREATE BOOKING ----------------
    @PostMapping
    public Map<String, String> createBooking(@RequestBody Map<String, Object> body) {
        try {
            Long venueId = Long.valueOf(body.get("venueId").toString());
            Long userId = Long.valueOf(body.get("userId").toString());
            String start = body.get("startDatetime").toString();
            String end = body.get("endDatetime").toString();
            Integer capacityRequired = Integer.valueOf(body.get("capacityRequired").toString());

            Booking b = bookingService.createBooking(
                    userId,
                    venueId,
                    LocalDateTime.parse(start),
                    LocalDateTime.parse(end),
                    capacityRequired
            );

            return Map.of("message",
                    "Your booking request has been sent. You will be notified once approved.");
        } catch (Exception ex) {
            return Map.of("error", ex.getMessage());
        }
    }

    // ---------------- GET ALL BOOKINGS (Admin) ----------------
    @GetMapping("/all")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // ---------------- GET USER BOOKINGS ----------------
    @GetMapping("/user/{userId}")
    public List<Booking> getUserBookings(@PathVariable Long userId) {
        return bookingService.getBookingsForUser(userId);
    }

    // ---------------- APPROVE BOOKING ----------------
    @PutMapping("/{id}/approve")
    public Map<String, String> approve(@PathVariable Long id) {
        try {
            bookingService.approveBooking(id);
            return Map.of("message", "Booking approved successfully");
        } catch (Exception ex) {
            return Map.of("error", ex.getMessage());
        }
    }

    // ---------------- REJECT BOOKING ----------------
    @PutMapping("/{id}/reject")
    public Map<String, String> reject(@PathVariable Long id) {
        try {
            bookingService.rejectBooking(id);
            return Map.of("message", "Booking rejected successfully");
        } catch (Exception ex) {
            return Map.of("error", ex.getMessage());
        }
    }

    // ---------------- CANCEL BOOKING ----------------
    @PutMapping("/status/{id}")
    public Map<String, String> changeStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            bookingService.updateBookingStatus(id, status);
            return Map.of("message", "Booking status updated");
        } catch (Exception ex) {
            return Map.of("error", ex.getMessage());
        }
    }

@PutMapping("/update/{id}")
public Map<String, String> updateBooking(@PathVariable Long id, @RequestBody Booking updatedBooking) {
    try {
        bookingService.updateBooking(id, updatedBooking);
        return Map.of("message", "Booking updated successfully");
    } catch (Exception ex) {
        return Map.of("error", ex.getMessage());
    }
}

//---------------- GET BOOKING BY ID ----------------
@GetMapping("/{id}")
public Booking getBookingById(@PathVariable Long id) {
 return bookingService.getBookingById(id);
}

}