// package project.com.controller;
//
// 
//
// 
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import project.com.model.Booking;
//import project.com.model.Owner;
//import project.com.model.Venue;
//import project.com.service.BookingService;
//import project.com.service.OwnerService;
//import project.com.service.VenueService;
//
//import java.util.List;
//import java.util.Map;
//
//@RestController
//@RequestMapping("/api/owners")
//@CrossOrigin(origins = "*")
//public class OwnerController {
//    @Autowired private OwnerService ownerService;
//    @Autowired private VenueService venueService;
//    @Autowired private BookingService bookingService;
//
//    @PostMapping("/add")
//    public Map<String, Object> register(@RequestBody Map<String, String> body) {
//        Owner o = ownerService.register(body.get("name"), body.get("phone"), body.get("email"), body.get("password"), body.get("venueType"));
//        return Map.of("message", "Registration Successful. You can now log in.", "ownerId", o.getId());
//    }
//
//    @PostMapping("/login")
//    public Owner login(@RequestBody Map<String, String> body) {
//        return ownerService.login(body.get("phone"), body.get("password"));
//    }
//
//    @GetMapping("/{ownerId}/venues")
//    public List<Venue> getVenues(@PathVariable Long ownerId) {
//        return venueService.getByOwner(ownerId);
//    }
//
//    @PostMapping("/{ownerId}/venues")
//    public Venue addVenue(@PathVariable Long ownerId, @RequestBody Venue v) {
//        return venueService.addVenue(ownerId, v);
//    }
//
////    @DeleteMapping("/{ownerId}/venues/{venueId}")
////    public Map<String,String> deleteVenue(@PathVariable Long ownerId, @PathVariable Long venueId) {
////        venueService.deleteVenue(ownerId, venueId);
////        return Map.of("message","Deleted");
////    }
//
//    @GetMapping("/{ownerId}/bookings/pending")
//    public List<Booking> pending(@PathVariable Long ownerId) {
//        return bookingService.getPendingForOwner(ownerId);
//    }
//}