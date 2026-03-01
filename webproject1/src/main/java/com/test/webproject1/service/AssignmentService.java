package com.test.webproject1.service;

import com.test.webproject1.dto.AssignmentDto;
import com.test.webproject1.entity.Assignment;
import com.test.webproject1.entity.Employee;
import com.test.webproject1.exception.ResourceNotFoundException;
import com.test.webproject1.repository.AssignmentRepository;
import com.test.webproject1.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssignmentService {

    private final AssignmentRepository repository;
    private final EmployeeRepository employeeRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public AssignmentService(AssignmentRepository repository,
                             EmployeeRepository employeeRepository) {
        this.repository = repository;
        this.employeeRepository = employeeRepository;
    }

    private AssignmentDto mapToDto(Assignment a) {
        return AssignmentDto.builder()
                .id(a.getId())
                .title(a.getTitle())
                .description(a.getDescription())
                .fileName(a.getFileName())
                .fileDownloadUri(a.getFileDownloadUri())
                .uploaderId(a.getUploader().getId())
                .uploaderName(a.getUploader().getName())
                .build();
    }

    public List<AssignmentDto> getAll() {
        return repository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public AssignmentDto upload(Long uploaderId,
                                String title,
                                String description,
                                MultipartFile file) throws IOException {

        Employee uploader = employeeRepository.findById(uploaderId)
                .orElseThrow(() -> new ResourceNotFoundException("Uploader not found"));

        String filename = System.currentTimeMillis() + "_" +
                StringUtils.cleanPath(file.getOriginalFilename());

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(uploadPath);

        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        Assignment assignment = Assignment.builder()
                .title(title)
                .description(description)
                .fileName(filename)
                .fileDownloadUri("/uploads/" + filename)
                .uploader(uploader)
                .build();

        return mapToDto(repository.save(assignment));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}