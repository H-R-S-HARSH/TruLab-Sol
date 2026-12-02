package com.trulab.solutions.model;

import java.util.List;

public record Brand(String name, String slug, List<String> productSlugs) {}
