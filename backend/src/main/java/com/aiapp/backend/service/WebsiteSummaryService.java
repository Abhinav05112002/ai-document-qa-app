package com.aiapp.backend.service;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;

import com.aiapp.backend.dto.WebsiteSummaryResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WebsiteSummaryService {

    private final LlmService llmService;

    public WebsiteSummaryResponse summarizeWebsite(
            String websiteUrl) throws Exception {

        Document document =
        Jsoup.connect(websiteUrl)

            .userAgent(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
                "AppleWebKit/537.36 (KHTML, like Gecko) " +
                "Chrome/124.0 Safari/537.36"
            )

            .header(
                "Accept-Language",
                "en-US,en;q=0.9"
            )

            .header(
                "Accept",
                "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
            )

            .header(
                "Connection",
                "keep-alive"
            )

            .timeout(10000)

            .get();
            
        String title = document.title();

        String extractedText =
                document.body().text();

        // limit text size
        if (extractedText.length() > 5000) {

            extractedText =
                    extractedText.substring(0, 5000);
        }

        String prompt = """
            Analyze and summarize this website.

            Explain:
            - what type of website it is
            - its purpose
            - important topics/services
            - key business/domain

            Website Content:
            """ + extractedText;

        String summary =
                llmService.generateResponse(prompt);

        return WebsiteSummaryResponse.builder()
                .title(title)
                .summary(summary)
                .extractedContent(extractedText)
                .build();
    }
}
