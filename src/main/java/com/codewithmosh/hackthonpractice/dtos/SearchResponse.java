package com.codewithmosh.hackthonpractice.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SearchResponse {
    private String question;
    private String message;
    private String sessionId;
}
