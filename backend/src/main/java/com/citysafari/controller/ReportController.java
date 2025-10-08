package com.citysafari.controller;

import com.citysafari.dto.DestinationReportDTO;
import com.citysafari.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/report")
public class ReportController {
    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping
    public ResponseEntity<DestinationReportDTO> getReport(@RequestParam String source,
                                                          @RequestParam String destination) {
        return ResponseEntity.ok(reportService.buildReport(source, destination));
    }
}
