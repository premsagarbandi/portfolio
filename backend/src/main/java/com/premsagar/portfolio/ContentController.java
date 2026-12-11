package com.premsagar.portfolio;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ContentController {
    private static final long ID = 1L;
    private final SiteContentRepository repo;
    private final ObjectMapper mapper;

    public ContentController(SiteContentRepository repo, ObjectMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    /** Public: the portfolio JSON ("{}" until the first save). */
    @GetMapping(value = "/content", produces = MediaType.APPLICATION_JSON_VALUE)
    public String get() {
        return repo.findById(ID).map(SiteContent::getContentJson).orElse("{}");
    }

    /** Admin only (JWT): replace the portfolio JSON. */
    @PutMapping(value = "/admin/content", consumes = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> save(@RequestBody String body) throws JsonProcessingException {
        if (body.length() > 3_000_000) throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE);
        JsonNode node = mapper.readTree(body);
        if (!node.isObject()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "JSON object expected");
        repo.save(new SiteContent(ID, body));
        return Map.of("ok", true);
    }
}
