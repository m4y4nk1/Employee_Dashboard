package com.test.webproject1.controller;

import com.test.webproject1.dto.AssignmentDto;
import com.test.webproject1.service.AssignmentService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {

    private final AssignmentService service;

    public AssignmentController(AssignmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<AssignmentDto> getAll() {
        return service.getAll();
    }

    @PostMapping("/upload")
    public AssignmentDto upload(
            @RequestParam Long uploaderId,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam MultipartFile file) throws IOException {

        return service.upload(uploaderId, title, description, file);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}