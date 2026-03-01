package com.test.webproject1.service;

import com.test.webproject1.entity.Assignment;
import com.test.webproject1.entity.Comment;
import com.test.webproject1.exception.ResourceNotFoundException;
import com.test.webproject1.repository.AssignmentRepository;
import com.test.webproject1.repository.CommentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    private final CommentRepository repo;
    private final AssignmentRepository assignmentRepository;

    public CommentService(CommentRepository repo,
                          AssignmentRepository assignmentRepository) {
        this.repo = repo;
        this.assignmentRepository = assignmentRepository;
    }

    public Comment addComment(Long assignmentId, Comment comment) {

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Assignment not found"));

        comment.setAssignment(assignment);

        return repo.save(comment);
    }

    public List<Comment> getCommentsForAssignment(Long assignmentId) {

        if (!assignmentRepository.existsById(assignmentId)) {
            throw new ResourceNotFoundException("Assignment not found");
        }

        return repo.findByAssignmentId(assignmentId);
    }
}