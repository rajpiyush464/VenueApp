 package project.com.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import project.com.model.Venue;
import project.com.repository.VenueRepository;

import java.util.List;

@Service
public class VenueService {

    @Autowired 
    private VenueRepository venueRepository;

    // Add a venue (no ownerId required)
    public Venue addVenue(Venue v) {
        return venueRepository.save(v);
    }

    // Search venues by location
    public List<Venue> search(String location) {
        if (location == null || location.isEmpty()) {
            return venueRepository.findAll();
        }
        return venueRepository.findByLocationContainingIgnoreCase(location);
    }

    // Get all venues
    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }

    // Delete a venue by ID
    public void deleteVenue(Long venueId) {
        Venue v = venueRepository.findById(venueId)
                .orElseThrow(() -> new IllegalArgumentException("Venue not found"));
        venueRepository.delete(v);
    }

    // Update a venue
    public Venue updateVenue(Long venueId, Venue updatedVenue) {
        Venue existingVenue = venueRepository.findById(venueId)
                .orElseThrow(() -> new RuntimeException("Venue not found"));

        existingVenue.setName(updatedVenue.getName());
        existingVenue.setLocation(updatedVenue.getLocation());
        existingVenue.setType(updatedVenue.getType());
        existingVenue.setPrice(updatedVenue.getPrice());
        existingVenue.setIsActive(updatedVenue.getIsActive());

        return venueRepository.save(existingVenue);
    }
}