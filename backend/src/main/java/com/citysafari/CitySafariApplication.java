package com.citysafari;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class CitySafariApplication {

    public static void main(String[] args) {
        SpringApplication.run(CitySafariApplication.class, args);
    }
}
