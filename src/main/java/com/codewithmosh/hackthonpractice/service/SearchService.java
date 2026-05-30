package com.codewithmosh.hackthonpractice.service;

import com.codewithmosh.hackthonpractice.dtos.SearchRequest;
import com.codewithmosh.hackthonpractice.dtos.SearchResponse;
import com.codewithmosh.hackthonpractice.entities.ChatHistory;
import com.codewithmosh.hackthonpractice.repositories.ChatHistoryRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class SearchService {
    private final RestTemplate restTemplate;
    @Value("${groq.api.key}")
    private String apiKey;

    private final ChatHistoryRepository chatHistoryRepository;
    public SearchService(RestTemplate restTemplate, ChatHistoryRepository chatHistoryRepository) {
        this.restTemplate = restTemplate;
        this.chatHistoryRepository = chatHistoryRepository;
    }

    public SearchResponse explainWithAi(SearchRequest request){
        String url = "https://api.groq.com/openai/v1/chat/completions";
        String systemMessage = "You are an economics teacher explaining concepts to young Ghanaians between the ages of 15 and 25. Avoid jargon, use simple everyday language, and where possible reference things a young Ghanaian would relate to. Frame all explanations around Ghana's economy, the cedi, Ghana's institutions like the Bank of Ghana, and real Ghanaian scenarios. Keep your explanation under 200 words. " +
                "When the user explicitly asks for a chart or graph, include a JSON block at the very end of your response, wrapped in a code block marked as json, structured exactly like this: {\"chartData\": {\"labels\": [...], \"values\": [...]}}. Use realistic approximate figures based on actual historical trends, not smooth projections, and include at least 5 to 7 data points. " +
                "For all other questions, respond in plain text only with no JSON.";

        String sessionId = (request.getSessionId() != null && !request.getSessionId().isBlank())
                ? request.getSessionId()
                : UUID.randomUUID().toString();

        HttpHeaders headers= new HttpHeaders();
        headers.set("Authorization","Bearer "+apiKey);
        headers.set("Content-Type","application/json");

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "system", "content", systemMessage));

        // inject prior session turns so the AI has conversation context
        List<ChatHistory> history = chatHistoryRepository.findTop10BySessionIdOrderByCreatedAtAsc(sessionId);
        for (ChatHistory turn : history) {
            messages.add(Map.of("role", "user", "content", turn.getQuestion()));
            messages.add(Map.of("role", "assistant", "content", turn.getAnswer()));
        }

        messages.add(Map.of("role", "user", "content",
                "The question is: " + request.getQuestion() + ". Country context: " + request.getCountry()));

        Map<String,Object> requestBody = new HashMap<>();
        requestBody.put("model","llama-3.3-70b-versatile");
        requestBody.put("messages", messages);

        HttpEntity<Map<String,Object>> userRequest = new HttpEntity<>(requestBody,headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(url,userRequest, Map.class);

        Map<String,Object> body = response.getBody();
        var choices = (java.util.List) body.get("choices");
        var firstChoice = (Map) choices.get(0);
        var messageMap = (Map) firstChoice.get("message");
        String actualMessage = (String) messageMap.get("content");

        SearchResponse searchResponse = new SearchResponse();
        searchResponse.setMessage(actualMessage);
        searchResponse.setQuestion(request.getQuestion());
        searchResponse.setSessionId(sessionId);

        ChatHistory chatHistory = ChatHistory.builder()
                .answer(actualMessage)
                .question(request.getQuestion())
                .sessionId(sessionId)
                .createdAt(LocalDateTime.now())
                .build();
        chatHistoryRepository.save(chatHistory);

        return searchResponse;
    }
}