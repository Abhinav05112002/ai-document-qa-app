package com.aiapp.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.aiapp.backend.dto.WebsiteSummaryRequest;
import com.aiapp.backend.dto.WebsiteSummaryResponse;
import com.aiapp.backend.service.WebsiteSummaryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/websites")
@RequiredArgsConstructor
public class WebsiteSummaryController {

    private final WebsiteSummaryService
            websiteSummaryService;

    @PostMapping("/summarize")
    public ResponseEntity<WebsiteSummaryResponse>
    summarizeWebsite(
            @RequestBody
            WebsiteSummaryRequest request)
            throws Exception {

        return ResponseEntity.ok(
                websiteSummaryService
                    .summarizeWebsite(
                        request.getUrl()
                    )
        );
    }
}
