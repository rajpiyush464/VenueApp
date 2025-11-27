  package project.com.model;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "venues")
public class Venue {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

//    @ManyToOne
//    @JoinColumn(name="owner_id", nullable=false)
//    private Owner owner;

    @Column(nullable=false)
    private String name;

    private String location;
    private Double price;
    private Integer capacity;
    private String type;
    private boolean isActive = true;
    private LocalDateTime createdAt = LocalDateTime.now();

    // getters and setters
    public Long getId(){return id;}
    public void setId(Long id){this.id = id;}
 // public Owner getOwner(){return owner;}
//  public void setOwner(Owner owner){this.owner = owner;}
    public String getName(){return name;}
    public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public void setName(String name){this.name = name;}
    public String getLocation(){return location;}
    public void setLocation(String location){this.location = location;}
    public Double getPrice(){return price;}
    public void setPrice(Double price){this.price = price;}
    public Integer getCapacity(){return capacity;}
    public void setCapacity(Integer capacity){this.capacity = capacity;}
   // public String getSpaceType(){return spaceType;}
    //public void setSpaceType(String spaceType){this.spaceType = spaceType;}
    public Boolean getIsActive(){return isActive;}
    public void setIsActive(Boolean isActive){this.isActive = isActive;}
    public LocalDateTime getCreatedAt(){return createdAt;}
    public void setCreatedAt(LocalDateTime createdAt){this.createdAt = createdAt;}
	public Venue(Long id,   String name, String location, Double price, Integer capacity, String type,
			Boolean isActive, LocalDateTime createdAt) {
		super();
		this.id = id;
		//this.owner = owner;
		this.name = name;
		this.location = location;
		this.price = price;
		this.capacity = capacity;
		this.type = type;
		this.isActive = isActive;
		this.createdAt = createdAt;
	}
	public Venue() {
		super();
		// TODO Auto-generated constructor stub
	}
	 
}