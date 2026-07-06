package com.example.expensetracker.controller;


import com.example.expensetracker.dto.ExpenseDTO;
import com.example.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;


@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService service;

    public ExpenseController(ExpenseService service) {
        this.service = service;
    }

    @GetMapping
    public List<ExpenseDTO> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ExpenseDTO getById(@PathVariable String id) {
        return service.findById(id);
    }

    @PostMapping
    public ResponseEntity<ExpenseDTO> create(@Valid @RequestBody ExpenseDTO dto) {
        ExpenseDTO created = service.create(dto);
        return ResponseEntity.created(URI.create("/api/expenses/" + created.getId())).body(created);
    }

    @PutMapping("/{id}")
    public ExpenseDTO update(@PathVariable String id, @Valid @RequestBody ExpenseDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/category/{category}")
    public List<ExpenseDTO> byCategory(@PathVariable String category) {
        return service.findByCategory(category);
    }
}
