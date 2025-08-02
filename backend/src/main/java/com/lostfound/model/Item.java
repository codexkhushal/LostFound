package com.lostfound.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "items")
@EntityListeners(AuditingEntityListener.class)
public class Item {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank
    @Size(min = 3, max = 200)
    private String title;
    
    @Size(max = 1000)
    private String description;
    
    @Enumerated(EnumType.STRING)
    @NotNull
    private ItemType type;
    
    @Enumerated(EnumType.STRING)
    @NotNull
    private ItemCategory category;
    
    @Enumerated(EnumType.STRING)
    private ItemStatus status = ItemStatus.ACTIVE;
    
    private String brand;
    
    private String color;
    
    private String size;
    
    private String model;
    
    private String serialNumber;
    
    private BigDecimal estimatedValue;
    
    private String reward;
    
    @NotNull
    private Double latitude;
    
    @NotNull
    private Double longitude;
    
    @Size(max = 500)
    private String address;
    
    @Size(max = 100)
    private String city;
    
    @Size(max = 100)
    private String state;
    
    @Size(max = 20)
    private String zipCode;
    
    @Size(max = 100)
    private String country;
    
    private LocalDateTime lostFoundDate;
    
    private LocalDateTime recoveredDate;
    
    private String recoveredBy;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @OneToMany(mappedBy = "item", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ItemImage> images = new ArrayList<>();
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    // Constructors
    public Item() {}
    
    public Item(String title, String description, ItemType type, ItemCategory category, 
                Double latitude, Double longitude, User user) {
        this.title = title;
        this.description = description;
        this.type = type;
        this.category = category;
        this.latitude = latitude;
        this.longitude = longitude;
        this.user = user;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public ItemType getType() {
        return type;
    }
    
    public void setType(ItemType type) {
        this.type = type;
    }
    
    public ItemCategory getCategory() {
        return category;
    }
    
    public void setCategory(ItemCategory category) {
        this.category = category;
    }
    
    public ItemStatus getStatus() {
        return status;
    }
    
    public void setStatus(ItemStatus status) {
        this.status = status;
    }
    
    public String getBrand() {
        return brand;
    }
    
    public void setBrand(String brand) {
        this.brand = brand;
    }
    
    public String getColor() {
        return color;
    }
    
    public void setColor(String color) {
        this.color = color;
    }
    
    public String getSize() {
        return size;
    }
    
    public void setSize(String size) {
        this.size = size;
    }
    
    public String getModel() {
        return model;
    }
    
    public void setModel(String model) {
        this.model = model;
    }
    
    public String getSerialNumber() {
        return serialNumber;
    }
    
    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
    
    public BigDecimal getEstimatedValue() {
        return estimatedValue;
    }
    
    public void setEstimatedValue(BigDecimal estimatedValue) {
        this.estimatedValue = estimatedValue;
    }
    
    public String getReward() {
        return reward;
    }
    
    public void setReward(String reward) {
        this.reward = reward;
    }
    
    public Double getLatitude() {
        return latitude;
    }
    
    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }
    
    public Double getLongitude() {
        return longitude;
    }
    
    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }
    
    public String getAddress() {
        return address;
    }
    
    public void setAddress(String address) {
        this.address = address;
    }
    
    public String getCity() {
        return city;
    }
    
    public void setCity(String city) {
        this.city = city;
    }
    
    public String getState() {
        return state;
    }
    
    public void setState(String state) {
        this.state = state;
    }
    
    public String getZipCode() {
        return zipCode;
    }
    
    public void setZipCode(String zipCode) {
        this.zipCode = zipCode;
    }
    
    public String getCountry() {
        return country;
    }
    
    public void setCountry(String country) {
        this.country = country;
    }
    
    public LocalDateTime getLostFoundDate() {
        return lostFoundDate;
    }
    
    public void setLostFoundDate(LocalDateTime lostFoundDate) {
        this.lostFoundDate = lostFoundDate;
    }
    
    public LocalDateTime getRecoveredDate() {
        return recoveredDate;
    }
    
    public void setRecoveredDate(LocalDateTime recoveredDate) {
        this.recoveredDate = recoveredDate;
    }
    
    public String getRecoveredBy() {
        return recoveredBy;
    }
    
    public void setRecoveredBy(String recoveredBy) {
        this.recoveredBy = recoveredBy;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public List<ItemImage> getImages() {
        return images;
    }
    
    public void setImages(List<ItemImage> images) {
        this.images = images;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    // Helper methods
    public String getFullAddress() {
        StringBuilder address = new StringBuilder();
        if (this.address != null) {
            address.append(this.address);
        }
        if (this.city != null) {
            if (address.length() > 0) address.append(", ");
            address.append(this.city);
        }
        if (this.state != null) {
            if (address.length() > 0) address.append(", ");
            address.append(this.state);
        }
        if (this.zipCode != null) {
            if (address.length() > 0) address.append(" ");
            address.append(this.zipCode);
        }
        if (this.country != null) {
            if (address.length() > 0) address.append(", ");
            address.append(this.country);
        }
        return address.toString();
    }
    
    public void markAsRecovered(String recoveredBy) {
        this.status = ItemStatus.RECOVERED;
        this.recoveredDate = LocalDateTime.now();
        this.recoveredBy = recoveredBy;
    }
    
    public void addImage(ItemImage image) {
        if (this.images.size() < 5) {
            this.images.add(image);
            image.setItem(this);
        }
    }
    
    public enum ItemType {
        LOST, FOUND
    }
    
    public enum ItemCategory {
        ELECTRONICS, CLOTHING, JEWELRY, DOCUMENTS, PETS, VEHICLES, 
        BOOKS, SPORTS_EQUIPMENT, MUSICAL_INSTRUMENTS, OTHER
    }
    
    public enum ItemStatus {
        ACTIVE, RECOVERED, EXPIRED, DELETED
    }
} 