package com.aiapp.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class WebsiteSummaryResponse {

    private String title;

    private String summary;

    private String extractedContent;
}
