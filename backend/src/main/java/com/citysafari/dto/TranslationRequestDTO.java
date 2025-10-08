package com.citysafari.dto;

public class TranslationRequestDTO {
    private String text;
    private String target;

    // Explicit getters/setters and an alias for compatibility with TranslationService
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public String getTarget() { return target; }
    public void setTarget(String target) { this.target = target; }

    // Alias expected by TranslationService
    public String getSourceText() { return text; }

    public TranslationRequestDTO() {}
    public TranslationRequestDTO(String text, String target) {
        this.text = text;
        this.target = target;
    }
}
