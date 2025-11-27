// package project.com.service;
//
//
//
// 
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.stereotype.Service;
//
//import project.com.model.Owner;
//import project.com.repository.OwnerRepository;
//
//import java.util.Optional;
//
//@Service
//public class OwnerService {
//    @Autowired private OwnerRepository ownerRepository;
//    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
//
//    public Owner register(String name, String phone, String email, String password, String venueType) {
//        if (ownerRepository.findByPhone(phone).isPresent()) {
//            throw new IllegalArgumentException("Phone already registered as owner.");
//        }
//        Owner o = new Owner();
//        o.setName(name); o.setPhone(phone); o.setEmail(email); o.setVenueType(venueType);
//        o.setPasswordHash(encoder.encode(password));
//        return ownerRepository.save(o);
//    }
//
//    public Owner login(String phone, String password) {
//        Optional<Owner> op = ownerRepository.findByPhone(phone);
//        if (op.isEmpty()) throw new IllegalArgumentException("Invalid credentials. Please register.");
//        Owner o = op.get();
//        if (!encoder.matches(password, o.getPasswordHash())) throw new IllegalArgumentException("Invalid credentials. Please register.");
//        return o;
//    }
//}