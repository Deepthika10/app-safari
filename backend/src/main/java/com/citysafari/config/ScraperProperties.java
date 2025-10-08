package com.citysafari.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ScraperProperties {
    @Value("${scraping.timeout:10000}")
    private int timeout;

    @Value("${scraping.user-agent:Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36}")
    private String userAgent;

    public int getTimeout() { return timeout; }
    public String getUserAgent() { return userAgent; }
}
