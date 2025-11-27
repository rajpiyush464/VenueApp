 package project.com.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import project.com.model.User;
import project.com.repository.UserRepository;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // REGISTER (Plain text password)
    public User register(String name, String phone, String email, String password) {
        if (userRepository.findByPhone(phone).isPresent()) {
            throw new IllegalArgumentException("Phone already registered. Try login.");
        }

        User u = new User();
        u.setName(name);
        u.setPhone(phone);
        u.setEmail(email);
        u.setPasswordHash(password);   // save plain text
        return userRepository.save(u);
    }

    // LOGIN (Plain text comparison)
    public User login(String phone, String password) {
        Optional<User> op = userRepository.findByPhone(phone);
        if (op.isEmpty()) {
            throw new IllegalArgumentException("Invalid credentials. Please register.");
        }

        User u = op.get();

        // simple string comparison (NO encryption)
        if (!u.getPasswordHash().trim().equals(password.trim())) {
            throw new IllegalArgumentException("Invalid password.");
        }

        return u;
    }
}