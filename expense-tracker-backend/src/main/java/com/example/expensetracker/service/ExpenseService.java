package com.example.expensetracker.service;


import com.example.expensetracker.dto.ExpenseDTO;
import com.example.expensetracker.exception.ResourceNotFoundException;
import com.example.expensetracker.model.Expense;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class ExpenseService {

    private final ExpenseRepository repository;

    public ExpenseService(ExpenseRepository repository) {
        this.repository = repository;
    }

    private ExpenseDTO toDTO(Expense e) {
        ExpenseDTO d = new ExpenseDTO();
        d.setId(e.getId());
        d.setTitle(e.getTitle());
        d.setCategory(e.getCategory());
        d.setAmount(e.getAmount());
        d.setDate(e.getDate());
        d.setNote(e.getNote());
        return d;
    }

    private Expense toEntity(ExpenseDTO d) {
        Expense e = new Expense();
        e.setTitle(d.getTitle());
        e.setCategory(d.getCategory());
        e.setAmount(d.getAmount());
        e.setDate(d.getDate());
        e.setNote(d.getNote());
        return e;
    }

    public List<ExpenseDTO> findAll() {
        return repository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public ExpenseDTO findById(String id) {
        Expense e = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Expense not found with id " + id));
        return toDTO(e);
    }

    public ExpenseDTO create(ExpenseDTO dto) {
        Expense e = toEntity(dto);
        Expense saved = repository.save(e);
        return toDTO(saved);
    }

    public ExpenseDTO update(String id, ExpenseDTO dto) {
        Expense e = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Expense not found with id " + id));
        e.setTitle(dto.getTitle());
        e.setCategory(dto.getCategory());
        e.setAmount(dto.getAmount());
        e.setDate(dto.getDate());
        e.setNote(dto.getNote());
        Expense updated = repository.save(e);
        return toDTO(updated);
    }

    public void delete(String id) {
        Expense e = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Expense not found with id " + id));
        repository.delete(e);
    }

    public List<ExpenseDTO> findByCategory(String category) {
        return repository.findByCategory(category).stream().map(this::toDTO).collect(Collectors.toList());
    }
}
