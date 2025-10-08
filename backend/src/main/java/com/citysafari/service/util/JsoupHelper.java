package com.citysafari.service.util;

import com.citysafari.config.ScraperProperties;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.Connection;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class JsoupHelper {
    private static final Logger log = LoggerFactory.getLogger(JsoupHelper.class);
    private final ScraperProperties props;

    public JsoupHelper(ScraperProperties props) {
        this.props = props;
    }

    public Document get(String url) throws Exception {
        log.debug("Fetching URL: {}", url);
        return Jsoup.connect(url)
                .userAgent(props.getUserAgent())
                .timeout(props.getTimeout())
                .followRedirects(true)
                .get();
    }

    public String getBody(String url) throws Exception {
        log.debug("Fetching BODY URL: {}", url);
        Connection.Response resp = Jsoup.connect(url)
                .ignoreContentType(true)
                .userAgent(props.getUserAgent())
                .timeout(props.getTimeout())
                .followRedirects(true)
                .execute();
        return resp.body();
    }
}
