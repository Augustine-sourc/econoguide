package com.codewithmosh.hackthonpractice.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SearchRequest {
    private String question;
    private String country;
    private String sessionId;
}
