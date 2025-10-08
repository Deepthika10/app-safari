package com.citysafari.controller;

import com.citysafari.dto.TranslationRequestDTO;
import com.citysafari.dto.TranslationResponseDTO;
import com.citysafari.service.TranslationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/translate")
public class TranslationController {
    private final TranslationService translationService;

    public TranslationController(TranslationService translationService) {
        this.translationService = translationService;
    }

    @PostMapping
    public ResponseEntity<TranslationResponseDTO> translate(@RequestBody TranslationRequestDTO request) {
        return ResponseEntity.ok(translationService.translate(request));
    }
}
