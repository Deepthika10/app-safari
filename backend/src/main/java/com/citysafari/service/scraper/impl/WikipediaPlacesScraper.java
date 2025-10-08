package com.citysafari.service.scraper.impl;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Component;

import com.citysafari.dto.PlaceDTO;
import com.citysafari.service.scraper.PlacesScraper;
import com.citysafari.service.util.JsoupHelper;

@Component
public class WikipediaPlacesScraper implements PlacesScraper {
    private final JsoupHelper jsoupHelper;

    public WikipediaPlacesScraper(JsoupHelper jsoupHelper) {
        this.jsoupHelper = jsoupHelper;
    }

    @Override
    public boolean supports(String destination) {
        return destination != null && destination.trim().length() > 1;
    }

    @Override
    public int order() { return 10; }

    @Override
    public List<PlaceDTO> scrape(String destination) throws Exception {
        String page = URLEncoder.encode(destination.trim(), StandardCharsets.UTF_8);
        String url = "https://en.wikipedia.org/wiki/" + page;
        Document doc = jsoupHelper.get(url);

        List<PlaceDTO> places = new ArrayList<>();

        // Heuristic: find sections likely listing attractions
        Elements headers = doc.select("h2, h3");
        for (Element h : headers) {
            String title = h.text().toLowerCase();
            if (title.contains("tourism") || title.contains("attraction") || title.contains("places") || title.contains("landmark")) {
                Element section = h;
                // find next UL after the header
                Element ul = findNextList(section);
                if (ul != null) {
                    for (Element li : ul.select("> li")) {
                        Element anchor = li.selectFirst("a");
                        String name = anchor != null ? anchor.text() : li.text();
                        String desc = li.text();
                        if (name != null && !name.isBlank()) {
                            places.add(new PlaceDTO(name, "Attraction", null, truncate(desc, 220), null));
                        }
                        if (places.size() >= 10) break;
                    }
                }
            }
            if (places.size() >= 10) break;
        }

        // Fallback: infobox list of landmarks if any
        if (places.isEmpty()) {
            Elements lists = doc.select(".infobox ul li");
            for (Element li : lists) {
                String name = li.text();
                if (name != null && name.length() > 3) {
                    places.add(new PlaceDTO(name, "Attraction", null, name, null));
                }
                if (places.size() >= 8) break;
            }
        }

        return places;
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

    private String truncate(String s, int max) {
        if (s == null) return null;
        if (s.length() <= max) return s;
        return s.substring(0, max - 1) + "…";
    }
}
