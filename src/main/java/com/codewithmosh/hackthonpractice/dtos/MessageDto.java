package com.codewithmosh.hackthonpractice.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class MessageDto {
    private String role;
    private String content;
}
