package com.test.webproject1.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AssignmentDto {

    private Long id;
    private String title;
    private String description;
    private String fileName;
    private String fileDownloadUri;

    private Long uploaderId;
    private String uploaderName;
}