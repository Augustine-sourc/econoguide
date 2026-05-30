package com.codewithmosh.hackthonpractice.controllers;

import com.codewithmosh.hackthonpractice.dtos.MessageDto;
import com.codewithmosh.hackthonpractice.dtos.SessionSummary;
import com.codewithmosh.hackthonpractice.entities.ChatHistory;
import com.codewithmosh.hackthonpractice.repositories.ChatHistoryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
public class ChatSessionController {

    private final ChatHistoryRepository chatHistoryRepository;

    public ChatSessionController(ChatHistoryRepository chatHistoryRepository) {
        this.chatHistoryRepository = chatHistoryRepository;
    }

    @GetMapping("/api/chats")
    public ResponseEntity<List<SessionSummary>> getAllSessions() {
        List<ChatHistory> firstMessages = chatHistoryRepository.findFirstMessagePerSession();
        List<SessionSummary> sessions = firstMessages.stream()
                .map(c -> new SessionSummary(c.getSessionId(), c.getQuestion()))
                .toList();
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/api/chats/{sessionId}")
    public ResponseEntity<List<MessageDto>> getSessionMessages(@PathVariable String sessionId) {
        List<ChatHistory> history = chatHistoryRepository.findBySessionIdOrderByCreatedAtAsc(sessionId);
        List<MessageDto> messages = new ArrayList<>();
        for (ChatHistory turn : history) {
            messages.add(new MessageDto("user", turn.getQuestion()));
            messages.add(new MessageDto("assistant", turn.getAnswer()));
        }
        return ResponseEntity.ok(messages);
    }
}

