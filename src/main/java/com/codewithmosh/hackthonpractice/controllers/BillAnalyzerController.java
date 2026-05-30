package com.codewithmosh.hackthonpractice.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;
import java.util.List;
import java.util.Map;

@RestController
public class BillAnalyzerController {

    private final RestTemplate restTemplate;

    @Value("${groq.api.key}")
    private String groqApiKey;

    public BillAnalyzerController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @PostMapping("/api/analyze-bill")
    public ResponseEntity<Map<String, String>> analyzeBill(@RequestParam("bill") MultipartFile bill) throws IOException {
        String base64Image = Base64.getEncoder().encodeToString(bill.getBytes());
        String mimeType = bill.getContentType() != null ? bill.getContentType() : "image/jpeg";

        String systemPrompt = "You are a financial assistant helping young Ghanaians understand their utility bills. " +
                "When given a Ghana Water Company or ECG (Electricity Company of Ghana) bill image, you must: " +
                "1. Identify the bill type and customer details visible. " +
                "2. Break down each charge line by line in simple language. " +
                "3. Flag anything that looks unusually high or suspicious. " +
                "4. Give 2-3 practical saving tips specific to Ghana (e.g. prepaid meter benefits, off-peak usage). " +
                "5. End by asking if the user has any questions about the bill. " +
                "Use simple everyday language a young Ghanaian would understand. Format your response clearly with sections.";

        Map<String, Object> imageContent = Map.of(
                "type", "image_url",
                "image_url", Map.of("url", "data:" + mimeType + ";base64," + base64Image)
        );
        Map<String, Object> textContent = Map.of("type", "text", "text", "Please analyze this Ghanaian utility bill.");

        Map<String, Object> userMessage = Map.of("role", "user", "content", List.of(textContent, imageContent));

        Map<String, Object> requestBody = Map.of(
                "model", "meta-llama/llama-4-scout-17b-16e-instruct",
                "messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        userMessage
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + groqApiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(
                "https://api.groq.com/openai/v1/chat/completions", request, Map.class);

        var choices = (List) response.getBody().get("choices");
        var firstChoice = (Map) choices.get(0);
        var message = (Map) firstChoice.get("message");
        String content = (String) message.get("content");

        return ResponseEntity.ok(Map.of("analysis", content));
    }
}

