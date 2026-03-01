package com.test.webproject1.service;

import com.test.webproject1.dto.EmployeeDto;
import com.test.webproject1.entity.Employee;
import com.test.webproject1.exception.ResourceNotFoundException;
import com.test.webproject1.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    // Convert Entity → DTO
    private EmployeeDto mapToDto(Employee e) {
        return EmployeeDto.builder()
                .id(e.getId())
                .name(e.getName())
                .email(e.getEmail())
                .role(e.getRole())
                .build();
    }

    // Convert DTO → Entity
    private Employee mapToEntity(EmployeeDto dto) {
        return Employee.builder()
                .id(dto.getId())
                .name(dto.getName())
                .email(dto.getEmail())
                .role(dto.getRole())
                .build();
    }

    public List<EmployeeDto> getAll() {
        return repository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public EmployeeDto getById(Long id) {
        Employee e = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        return mapToDto(e);
    }

    public EmployeeDto create(EmployeeDto dto) {
        Employee saved = repository.save(mapToEntity(dto));
        return mapToDto(saved);
    }

    public EmployeeDto update(Long id, EmployeeDto dto) {
        Employee existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        existing.setName(dto.getName());
        existing.setEmail(dto.getEmail());
        existing.setRole(dto.getRole());

        return mapToDto(repository.save(existing));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}