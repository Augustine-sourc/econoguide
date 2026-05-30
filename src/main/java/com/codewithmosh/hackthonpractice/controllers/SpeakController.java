package com.codewithmosh.hackthonpractice.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@RestController
public class SpeakController {

    private final RestTemplate restTemplate;

    @Value("${elevenlabs.api.key}")
    private String elevenLabsApiKey;

    @Value("${elevenlabs.voice.id}")
    private String voiceId;

    public SpeakController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @PostMapping("/api/speak")
    public ResponseEntity<?> speak(@RequestBody Map<String, String> body) {
        String text = body.get("text");
        String url = "https://api.elevenlabs.io/v1/text-to-speech/" + voiceId;

        HttpHeaders headers = new HttpHeaders();
        headers.set("xi-api-key", elevenLabsApiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(List.of(MediaType.parseMediaType("audio/mpeg")));

        Map<String, Object> requestBody = Map.of(
                "text", text,
                "model_id", "eleven_turbo_v2_5",
                "voice_settings", Map.of("stability", 0.5, "similarity_boost", 0.75)
        );

        try {
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
            ResponseEntity<byte[]> response = restTemplate.exchange(url, HttpMethod.POST, request, byte[].class);

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType("audio/mpeg"))
                    .body(response.getBody());
        } catch (HttpClientErrorException e) {
            System.err.println("ElevenLabs error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            return ResponseEntity.status(e.getStatusCode())
                    .body("ElevenLabs error: " + e.getResponseBodyAsString());
        }
    }
}

