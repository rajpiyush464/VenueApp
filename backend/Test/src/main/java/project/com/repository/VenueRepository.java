package project.com.repository;

 

 
import org.springframework.data.jpa.repository.JpaRepository;

import project.com.model.Venue;

import java.util.List;

public interface VenueRepository extends JpaRepository<Venue, Long> {
    List<Venue> findByLocationContainingIgnoreCase(String location);
   
 
}