package com.citysafari.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

import com.citysafari.dto.TranslationRequestDTO;
import com.citysafari.dto.TranslationResponseDTO;

import reactor.core.publisher.Mono;

@Service
public class TranslationService {
    private final WebClient webClient;
    private final String libreTranslateUrl;
    
    // Simple fallback translations for common words
    private final Map<String, Map<String, String>> translations = new HashMap<>();

    public TranslationService(WebClient webClient,
                              @Value("${libretranslate.url:https://libretranslate.de}") String libreTranslateUrl) {
        this.webClient = webClient;
        this.libreTranslateUrl = libreTranslateUrl;
        initializeTranslations();
    }
    
    private void initializeTranslations() {
        // Hindi translations
        Map<String, String> hindi = new HashMap<>();
        hindi.put("Transport", "परिवहन");
        hindi.put("Places", "स्थान");
        hindi.put("Food", "भोजन");
        hindi.put("Events", "कार्यक्रम");
        hindi.put("Weather", "मौसम");
        hindi.put("Clear sky", "साफ आसमान");
        hindi.put("Cloudy", "बादल");
        hindi.put("Rain", "बारिश");
        translations.put("hi", hindi);
        
        // Spanish translations
        Map<String, String> spanish = new HashMap<>();
        spanish.put("Transport", "Transporte");
        spanish.put("Places", "Lugares");
        spanish.put("Food", "Comida");
        spanish.put("Events", "Eventos");
        spanish.put("Weather", "Clima");
        spanish.put("Clear sky", "Cielo despejado");
        spanish.put("Cloudy", "Nublado");
        spanish.put("Rain", "Lluvia");
        translations.put("es", spanish);
        
        // French translations
        Map<String, String> french = new HashMap<>();
        french.put("Transport", "Transport");
        french.put("Places", "Lieux");
        french.put("Food", "Nourriture");
        french.put("Events", "Événements");
        french.put("Weather", "Météo");
        french.put("Clear sky", "Ciel dégagé");
        french.put("Cloudy", "Nuageux");
        french.put("Rain", "Pluie");
        translations.put("fr", french);
        
        // German translations
        Map<String, String> german = new HashMap<>();
        german.put("Transport", "Transport");
        german.put("Places", "Orte");
        german.put("Food", "Essen");
        german.put("Events", "Veranstaltungen");
        german.put("Weather", "Wetter");
        german.put("Clear sky", "Klarer Himmel");
        german.put("Cloudy", "Bewölkt");
        german.put("Rain", "Regen");
        translations.put("de", german);
        
        // Italian translations
        Map<String, String> italian = new HashMap<>();
        italian.put("Transport", "Trasporto");
        italian.put("Places", "Luoghi");
        italian.put("Food", "Cibo");
        italian.put("Events", "Eventi");
        italian.put("Weather", "Tempo");
        italian.put("Clear sky", "Cielo sereno");
        italian.put("Cloudy", "Nuvoloso");
        italian.put("Rain", "Pioggia");
        translations.put("it", italian);
    }

    public TranslationResponseDTO translate(TranslationRequestDTO request) {
        try {
            // First try our local translations for common words
            String localTranslation = translateLocally(request.getText(), request.getTarget());
            if (localTranslation != null) {
                return new TranslationResponseDTO(localTranslation);
            }
            
            // If not found locally, try external API with timeout
            Mono<Map<String, Object>> resp = webClient.post()
                    .uri(libreTranslateUrl + "/translate")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(BodyInserters.fromValue(Map.of(
                        "q", request.getText(),
                        "source", "auto",
                        "target", request.getTarget(),
                        "format", "text"
                    )))
                    .retrieve()
                    .bodyToMono(new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {})
                    .timeout(java.time.Duration.ofSeconds(5)); // 5 second timeout

            Map<String, Object> out = resp.block();
            if (out != null && out.get("translatedText") != null) {
                return new TranslationResponseDTO(String.valueOf(out.get("translatedText")));
            }
        } catch (Exception e) {
            System.out.println("Translation API failed, using fallback: " + e.getMessage());
        }
        
        // Fallback: return original text with a note
        return new TranslationResponseDTO("[" + request.getTarget().toUpperCase() + "] " + request.getText());
    }
    
    private String translateLocally(String text, String target) {
        Map<String, String> targetTranslations = translations.get(target);
        if (targetTranslations != null) {
            // Try exact match first
            String translation = targetTranslations.get(text);
            if (translation != null) {
                return translation;
            }
            
            // Try partial matches for longer text
            for (Map.Entry<String, String> entry : targetTranslations.entrySet()) {
                if (text.contains(entry.getKey())) {
                    return text.replace(entry.getKey(), entry.getValue());
                }
            }
        }
        return null;
    }
}
