 package project.com.controller;

 


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import project.com.model.Booking;
import project.com.model.User;
import project.com.service.BookingService;
import project.com.service.UserService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired 
    private UserService userService;

    @Autowired 
    private BookingService bookingService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        try {
            User u = userService.register(
                    body.get("name"),
                    body.get("phone"),
                    body.get("email"),
                    body.get("password")
            );

            return ResponseEntity.ok(Map.of(
                    "message", "Registered Successfully",
                    "userId", u.getId()
            ));

        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        try {
            User u = userService.login(body.get("phone"), body.get("password"));
            return ResponseEntity.ok(u);
        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}/bookings")
    public List<Booking> getBookings(@PathVariable Long id) {
        return bookingService.getBookingsForUser(id);
    }

    @PutMapping("/{id}/bookings/{bookingId}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id, @PathVariable Long bookingId) {
        bookingService.cancelBooking(id, bookingId);
        return ResponseEntity.ok(Map.of("message", "Booking cancelled"));
    }
}