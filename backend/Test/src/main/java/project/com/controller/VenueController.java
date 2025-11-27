 package project.com.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import project.com.model.Venue;
import project.com.service.VenueService;

import java.util.List;

@RestController
@RequestMapping("/api/venues")
@CrossOrigin(origins = "*")
public class VenueController {

    @Autowired 
    private VenueService venueService;

    //  ADD VENUE (no ownerId needed)

@PostMapping("/add")
public ResponseEntity<?> addVenue(@RequestBody Venue venue) {
    try {
        Venue saved = venueService.addVenue(venue);
        return ResponseEntity.ok(saved);
    } catch (Exception e) {
        e.printStackTrace(); // Logs the real error
        return ResponseEntity.status(500).body("Error: " + e.getMessage());
    }
}


    //  SEARCH VENUES
    @GetMapping("/search/{location}")
    public ResponseEntity<List<Venue>> search(@PathVariable String location) {
        List<Venue> venues = venueService.search(location);
        return ResponseEntity.ok(venues);
    }

    //  GET ALL VENUES
    @GetMapping("/all")
    public ResponseEntity<List<Venue>> getAllVenues() {
        List<Venue> venues = venueService.getAllVenues();
        return ResponseEntity.ok(venues);
    }

    //  GET VENUE BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Venue> get(@PathVariable Long id) {
        return venueService.getAllVenues()
                .stream()
                .filter(v -> v.getId().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    //  DELETE VENUE
    @DeleteMapping("/delete/{venueId}")
    public ResponseEntity<String> deleteVenue(@PathVariable Long venueId) {
        venueService.deleteVenue(venueId);
        return ResponseEntity.ok("Venue deleted");
    }

    //  UPDATE VENUE
    @PutMapping("/update/{venueId}")
    public ResponseEntity<Venue> updateVenue(@PathVariable Long venueId, @RequestBody Venue updatedVenue) {
        Venue v = venueService.updateVenue(venueId, updatedVenue);
        return ResponseEntity.ok(v);
    }
}