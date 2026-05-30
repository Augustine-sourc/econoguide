package com.codewithmosh.hackthonpractice.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SessionSummary {
    private String sessionId;
    private String label;
}
