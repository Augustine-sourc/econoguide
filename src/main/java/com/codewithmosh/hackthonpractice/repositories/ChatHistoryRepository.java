package com.codewithmosh.hackthonpractice.repositories;

import com.codewithmosh.hackthonpractice.entities.ChatHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ChatHistoryRepository extends JpaRepository<ChatHistory, Integer> {
    List<ChatHistory> findTop10BySessionIdOrderByCreatedAtAsc(String sessionId);
    List<ChatHistory> findBySessionIdOrderByCreatedAtAsc(String sessionId);

    @Query("SELECT c FROM ChatHistory c WHERE c.id IN (SELECT MIN(c2.id) FROM ChatHistory c2 WHERE c2.sessionId IS NOT NULL GROUP BY c2.sessionId) ORDER BY c.createdAt DESC")
    List<ChatHistory> findFirstMessagePerSession();
}