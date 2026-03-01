package com.test.webproject1.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Assignment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String fileName; // stored filename
    private String fileDownloadUri;
    
    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee uploader;
}