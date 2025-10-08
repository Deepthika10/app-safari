package com.citysafari.service.scraper.impl;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Component;

import com.citysafari.dto.EventDTO;
import com.citysafari.service.scraper.EventsScraper;
import com.citysafari.service.util.JsoupHelper;

@Component
public class WikipediaEventsScraper implements EventsScraper {
    private final JsoupHelper jsoupHelper;

    public WikipediaEventsScraper(JsoupHelper jsoupHelper) {
        this.jsoupHelper = jsoupHelper;
    }

    @Override
    public boolean supports(String destination) {
        return destination != null && destination.trim().length() > 1;
    }

    @Override
    public int order() { return 10; }

    @Override
    public List<EventDTO> scrape(String destination) throws Exception {
        String page = URLEncoder.encode(destination.trim(), StandardCharsets.UTF_8);

        // Try dedicated "List of ..." pages first for better signal
        List<String> candidatePaths = List.of(
                "List_of_festivals_in_" + page,
                "List_of_events_in_" + page,
                "Festivals_in_" + page,
                page // main city page as a last resort
        );

        LinkedHashMap<String, EventDTO> results = new LinkedHashMap<>();

        for (String path : candidatePaths) {
            try {
                String url = "https://en.wikipedia.org/wiki/" + path;
                Document doc = jsoupHelper.get(url);
                extractFromLists(doc, results);
                if (results.size() >= 12) break;
            } catch (Exception ignored) {
                // keep trying others
            }
        }

        return new ArrayList<>(results.values()).subList(0, Math.min(results.size(), 12));
    }

    private void extractFromLists(Document doc, Map<String, EventDTO> out) {
        // Strategy 1: Look for sections with headers related to events/festivals
        Elements headers = doc.select("h2, h3");
        for (Element h : headers) {
            String title = h.text().toLowerCase(Locale.ROOT);
            if (title.contains("festival") || title.contains("festivals") || title.contains("events") || title.contains("culture")) {
                Element ul = findNextList(h);
                if (ul != null) {
                    // Skip lists that live inside references or nav areas
                    if (isInReferenceOrNav(ul)) continue;
                    for (Element li : ul.select("> li")) {
                        String name;
                        Element a = li.selectFirst("a");
                        if (a != null && a.text() != null && !a.text().isBlank()) {
                            name = a.text();
                        } else {
                            name = li.text();
                        }
                        if (name != null) {
                            name = name.replaceAll("\\s+\\(.*?\\)$", "").trim(); // remove trailing parentheses
                        }
                        if (name != null && name.length() > 2 && looksLikeEventName(name) && !containsNewsLikePatterns(li.text()) && !out.containsKey(name)) {
                            String desc = truncate(li.text(), 240);
                            EventDTO dto = new EventDTO(name, null, null, "Festival/Event", null, desc);
                            out.put(name, dto);
                        }
                        if (out.size() >= 20) return;
                    }
                }
            }
            if (out.size() >= 20) return;
        }

        // Strategy 2: generic lists on the page
        if (out.isEmpty()) {
            Elements lists = doc.select("ul");
            for (Element ul : lists) {
                // skip navboxes and sidebars
                if (isInReferenceOrNav(ul)) {
                    continue;
                }
                for (Element li : ul.select("> li")) {
                    Element a = li.selectFirst("a");
                    String name = a != null ? a.text() : li.text();
                    if (name != null) {
                        name = name.replaceAll("\\s+\\(.*?\\)$", "").trim();
                    }
                    if (name != null && name.length() > 2 && looksLikeEventName(name) && !containsNewsLikePatterns(li.text()) && !out.containsKey(name)) {
                        String desc = truncate(li.text(), 220);
                        out.put(name, new EventDTO(name, null, null, "Event", null, desc));
                    }
                    if (out.size() >= 12) return;
                }
            }
        }
    }

    private Element findNextList(Element start) {
        Element cur = start.nextElementSibling();
        int hops = 0;
        while (cur != null && hops < 8) {
            if (cur.tagName().equals("ul")) return cur;
            cur = cur.nextElementSibling();
            hops++;
        }
        return null;
    }

    private boolean looksLikeEventName(String name) {
        String n = name.toLowerCase(Locale.ROOT);
        return n.contains("festival") || n.contains("fest") || n.contains("mela") || n.contains("utsav") || n.contains("fair") || n.contains("carnival") || n.contains("parade") || n.contains("concert") || n.contains("music") || n.contains("film") || n.contains("theatre") || n.contains("theater") || n.contains("expo") || n.contains("summit") || n.contains("conference") || n.contains("biennale") || n.contains("book fair") || n.contains("art fair");
    }

    private boolean containsNewsLikePatterns(String text) {
        if (text == null) return false;
        String t = text.toLowerCase(Locale.ROOT);
        // Contains month + year or date-like pattern typical to news citations
        String months = "january|february|march|april|may|june|july|august|september|october|november|december";
        return t.matches(".*(\\b(19|20)\\d{2}\\b).*") || t.matches(".*(\\b(" + months + ")\\b).*" );
    }

    private boolean isInReferenceOrNav(Element el) {
        return el.parents().stream().anyMatch(p -> {
            if (p.id() != null) {
                String id = p.id().toLowerCase(Locale.ROOT);
                if (id.contains("references") || id.contains("footnote") || id.contains("cite")) return true;
            }
            return p.classNames().stream().anyMatch(c -> {
                String lc = c.toLowerCase(Locale.ROOT);
                return lc.contains("infobox") || lc.contains("navbox") || lc.contains("sidebar") || lc.contains("reference") || lc.contains("mw-references-wrap");
            });
        });
    }

    private String truncate(String s, int max) {
        if (s == null) return null;
        if (s.length() <= max) return s;
        return s.substring(0, max - 1) + "…";
    }
}
