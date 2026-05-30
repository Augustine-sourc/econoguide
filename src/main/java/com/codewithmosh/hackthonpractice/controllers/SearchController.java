package com.codewithmosh.hackthonpractice.controllers;

import com.codewithmosh.hackthonpractice.dtos.SearchRequest;
import com.codewithmosh.hackthonpractice.dtos.SearchResponse;
import com.codewithmosh.hackthonpractice.service.SearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SearchController {
    private final SearchService service;

    public SearchController(SearchService service) {
        this.service = service;
    }

    @PostMapping("/api/explain")
    public ResponseEntity<SearchResponse> apiSearch(@RequestBody SearchRequest request){
       SearchResponse response = service.explainWithAi(request);
       return ResponseEntity.ok(response);
    }
}

