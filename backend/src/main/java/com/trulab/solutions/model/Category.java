package com.trulab.solutions.model;

import java.util.List;

public record Category(String name, List<ProductLink> products) {}
