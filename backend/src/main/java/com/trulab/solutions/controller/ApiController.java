package com.trulab.solutions.controller;

import com.trulab.solutions.model.*;
import com.trulab.solutions.service.SiteDataService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final SiteDataService siteDataService;

    public ApiController(SiteDataService siteDataService) {
        this.siteDataService = siteDataService;
    }

    @GetMapping("/general-lab")
    public List<Category> generalLab() {
        return siteDataService.getGeneralLabCategories();
    }

    @GetMapping("/analytical")
    public List<Category> analytical() {
        return siteDataService.getAnalyticalCategories();
    }

    @GetMapping("/consumables")
    public List<Category> consumables() {
        return siteDataService.getConsumableCategories();
    }

    @GetMapping("/brands")
    public List<Brand> brands() {
        return siteDataService.getAllBrands();
    }

    @GetMapping("/product/{slug}")
    public ResponseEntity<Map<String, Object>> product(@PathVariable String slug) {
        return siteDataService.getProduct(slug)
                .map(p -> ResponseEntity.ok(Map.of(
                        "product", p,
                        "brands", siteDataService.getBrandsForProduct(slug)
                )))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/brand/{slug}")
    public ResponseEntity<Map<String, Object>> brand(@PathVariable String slug) {
        return siteDataService.getBrand(slug)
                .map(b -> ResponseEntity.ok(Map.of(
                        "brand", b,
                        "products", siteDataService.getProductsForBrand(slug)
                )))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<SearchResult> search(@RequestParam String q) {
        return siteDataService.search(q);
    }

    @PostMapping("/enquiry")
    public ResponseEntity<Map<String, String>> enquiry(@Valid @RequestBody EnquiryRequest request) {
        return ResponseEntity.ok(Map.of(
                "status", "success",
                "message", "Thank you for your enquiry. Our team will contact you shortly."
        ));
    }
}
