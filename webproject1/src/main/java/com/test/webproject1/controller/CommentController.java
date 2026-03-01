package com.test.webproject1.controller;

import com.test.webproject1.entity.Comment;
import com.test.webproject1.service.CommentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    private final CommentService service;

    public CommentController(CommentService service) {
        this.service = service;
    }

    @PostMapping("/{assignmentId}")
    public Comment add(@PathVariable Long assignmentId,
                       @RequestBody Comment comment) {
        return service.addComment(assignmentId, comment);
    }

    @GetMapping("/assignment/{assignmentId}")
    public List<Comment> getByAssignment(@PathVariable Long assignmentId) {
        return service.getCommentsForAssignment(assignmentId);
    }
}