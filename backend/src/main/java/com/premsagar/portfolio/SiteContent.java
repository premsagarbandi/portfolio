package com.premsagar.portfolio;

import jakarta.persistence.*;

/** One row (id = 1) holding the whole portfolio as JSON. */
@Entity
@Table(name = "site_content")
public class SiteContent {
    @Id
    private Long id;

    @Column(name = "content_json", columnDefinition = "LONGTEXT", nullable = false)
    private String contentJson;

    public SiteContent() {}
    public SiteContent(Long id, String contentJson) { this.id = id; this.contentJson = contentJson; }

    public Long getId() { return id; }
    public String getContentJson() { return contentJson; }
    public void setContentJson(String contentJson) { this.contentJson = contentJson; }
}
