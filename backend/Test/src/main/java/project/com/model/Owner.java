//package project.com.model;
//
//import javax.persistence.*;
//import java.time.LocalDateTime;
//
//@Entity
//@Table(name = "owners")
//public class Owner {
//    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    @Column(nullable=false)
//    private String name;
//
//    @Column(nullable=false, unique=true)
//    private String phone;
//
//    private String email;
//
//    @Column(nullable=false)
//    private String passwordHash;
//
//    private String venueType;
//
//    private LocalDateTime createdAt = LocalDateTime.now();
//
//    // getters and setters
//    public Long getId(){return id;}
//    public void setId(Long id){this.id = id;}
//    public String getName(){return name;}
//    public void setName(String name){this.name = name;}
//    public String getPhone(){return phone;}
//    public void setPhone(String phone){this.phone = phone;}
//    public String getEmail(){return email;}
//    public void setEmail(String email){this.email = email;}
//    public String getPasswordHash(){return passwordHash;}
//    public void setPasswordHash(String passwordHash){this.passwordHash = passwordHash;}
//    public String getVenueType(){return venueType;}
//    public void setVenueType(String venueType){this.venueType = venueType;}
//    public java.time.LocalDateTime getCreatedAt(){return createdAt;}
//    public void setCreatedAt(java.time.LocalDateTime createdAt){this.createdAt = createdAt;}
//}
