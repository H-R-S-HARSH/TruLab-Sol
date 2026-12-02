package com.trulab.solutions.service;

import com.trulab.solutions.model.Brand;
import com.trulab.solutions.model.Category;
import com.trulab.solutions.model.ProductLink;
import com.trulab.solutions.model.SearchResult;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
public class SiteDataService {

    private final Map<String, ProductLink> productsBySlug = new LinkedHashMap<>();
    private final Map<String, Brand> brandsBySlug = new LinkedHashMap<>();
    private final List<Category> generalLabCategories;
    private final List<Category> analyticalCategories;
    private final List<Category> consumableCategories;
    private final List<Brand> allBrands;

    public SiteDataService() {
        registerProducts();
        registerBrands();
        generalLabCategories = buildGeneralLabCategories();
        analyticalCategories = buildAnalyticalCategories();
        consumableCategories = buildConsumableCategories();
        allBrands = new ArrayList<>(brandsBySlug.values());
    }

    private void registerProduct(String slug, String name, String brochureUrl, String brandSlug) {
        productsBySlug.put(slug, new ProductLink(name, slug, brochureUrl, brandSlug));
    }

    private void registerProducts() {
        registerProduct("lab-water-purification", "Laboratory Grade Water Purification System (Type I, II & III)", "/Brochure/", "asv-analytical");
        registerProduct("filtration-assembly", "Filtration Assembly & Filter Paper", "http://www.axivasichem.com/membrane-filters.aspx", "axi-bio");
        registerProduct("liquid-handling-system", "Liquid Handling System", "https://shop.brand.co.in/liquid-handling/micropipettes.html", "brand-scientific");
        registerProduct("zero-burette", "Zero Burette", null, "brand-scientific");
        registerProduct("bottle-top-dispenser", "Bottle Top Dispenser", null, "brand-scientific");
        registerProduct("manual-micropipette", "Manual Micropipette", null, "brand-scientific");
        registerProduct("electronic-micropipette", "Electronic Micropipette", null, "brand-scientific");
        registerProduct("pipette-controller", "Pipette Controller", null, "brand-scientific");
        registerProduct("stepper-pipette", "Stepper Pipette", null, "brand-scientific");
        registerProduct("corning-lse-labnet", "Corning LSE & Labnet Equipment", "https://www.corning.com/in/en/products/life-sciences/products/equipment.html", "corning");
        registerProduct("bench-top-small-equipment", "All Bench-top Small Equipment", null, "corning");
        registerProduct("bench-top-safety-equipment", "All Bench top and Safety Equipment", "https://ettoredarvi.com/", "ettor-darvi");
        registerProduct("biosafety-cabinet", "Biosafety Cabinet", null, "ettor-darvi");
        registerProduct("laminar-air-flow", "Laminar Air Flow", null, "ettor-darvi");
        registerProduct("water-bath", "Water Bath", null, "ettor-darvi");
        registerProduct("autoclave", "Vertical Autoclave & Horizontal Autoclave", null, "ettor-darvi");
        registerProduct("hot-air-oven", "Hot Air Oven", null, "ettor-darvi");
        registerProduct("bod-incubator", "BOD Incubator", null, "ettor-darvi");
        registerProduct("ultrasonic-bath", "Ultrasonic Bath (2 Litre to 200 Liters)", "https://www.samarthelectronics.com/ultrasonic-cleaner/", "samarth-electronics");
        registerProduct("shaking-water-bath", "Shaking Water Bath", null, "samarth-electronics");
        registerProduct("lab-refrigerator", "Laboratory Refrigerator (4°C, All Ranges)", "https://trufrostbiomedical.com/product-category/biomedical-refrigeration-products", "trufrost");
        registerProduct("deep-freezer-20", "Deep Freezer (-20°C)", null, "trufrost");
        registerProduct("dual-temp-freezer", "Dual Temperature Freezer (-30/-40°C)", null, "trufrost");
        registerProduct("ultra-low-freezer", "Ultra Low Temperature Freezer (-80/-86°C)", null, "trufrost");
        registerProduct("cold-room", "Cold Room (Customization Available)", null, "trufrost");
        registerProduct("ice-flaking-machine", "Ice Flaking Machine", null, "trufrost");
        registerProduct("centrifuges", "All range of Laboratory Centrifuges Mini Spin to high Speed Cooling Centrifuge, Floor Model etc.", "https://www.ugaiya.jp/solutions", "ugaiya-biosciences");
        registerProduct("liquid-nitrogen-container", "Liquid Nitrogen Sample Container", null, "ugaiya-biosciences");
        registerProduct("glassware-washer", "Automated Glassware Washer", null, "ugaiya-biosciences");

        registerProduct("aas-system", "Atomic Absorption Spectroscopy System", "https://www.analytik-jena.in", "analytik-jena");
        registerProduct("icp-oes", "Inductively Coupled Plasma-Optical Emission Spectroscopy", null, "analytik-jena");
        registerProduct("icp-ms", "Inductively Coupled Plasma-Mass Spectroscopy", null, "analytik-jena");
        registerProduct("lc-icp-ms", "LC-ICP-MS", null, "analytik-jena");
        registerProduct("toc-analyser", "TOC Analyser", null, "analytik-jena");
        registerProduct("cnsx", "CNSX", null, "analytik-jena");
        registerProduct("aox", "AOX", null, "analytik-jena");
        registerProduct("rotation-viscometer", "Rotation Viscometer", "https://www.anton-paar.com/in-en/products", "anton-paar");
        registerProduct("rheometer", "Rheometer", null, "anton-paar");
        registerProduct("xrd", "XRD", null, "anton-paar");
        registerProduct("bet-analyser", "BET Analyser", null, "anton-paar");
        registerProduct("indentation-system", "Indentation System", null, "anton-paar");
        registerProduct("uv-vis-spectrophotometer", "UV-Vis Spectrophotometer (Double Beam)", "https://www.bikai.jp/en/html/products", "bikai-japan");
        registerProduct("gc-system", "Gas Chromatography System", null, "bikai-japan");
        registerProduct("hplc-system", "High Pressure Liquid Chromatography System", null, "bikai-japan");
        registerProduct("gc-ms-system", "Gas Chromatography System-Mass Spectroscopy System", null, "bikai-japan");
        registerProduct("rota-vapor", "Rota-Vapor System (R-80, R-180, R-300, R-220, & R-250)", "https://www.buchi.com/en/products/instruments", "buchi");
        registerProduct("lyophilization", "Lyophilization System Lab Scale to Pilot Scale", null, "buchi");
        registerProduct("uv-vis-nir-portable", "UV-Vis NIR Spectroscopy Stream (Portable)", null, "buchi");
        registerProduct("uv-vis-nir-benchtop", "UV-Vis NIR Spectroscopy Stream (Bench Top)", null, "buchi");
        registerProduct("melting-point", "Melting Point Apparatus", null, "buchi");
        registerProduct("nitrogen-evaporation", "Nitrogen Evaporation System", null, "buchi");
        registerProduct("auto-kjeldahl", "Auto-Kjheldhal Apparatus", null, "buchi");
        registerProduct("vacuum-pump", "Vacuum Pump", null, "buchi");
        registerProduct("spray-drying", "Spray Drying System", null, "buchi");
        registerProduct("water-circulator-chiller", "Water Circulator Cum Chiller System", null, "buchi");
        registerProduct("microwave-digestion", "Microwave Digestion System", "https://cem.com/microwave-digestion", "cem");
        registerProduct("microwave-synthesis", "Microwave Synthesis System", null, "cem");
        registerProduct("microwave-peptide", "Microwave Peptide Synthesizer", null, "cem");
        registerProduct("microwave-fat-analyzer", "Microwave Based Fat Analyzer", null, "cem");
        registerProduct("solvent-extractor", "Solvent Extractor", null, "cem");
        registerProduct("protein-analyzer", "Protein Analyzer", null, "cem");
        registerProduct("sulfated-ashing", "Sulfated Ashing", null, "cem");
        registerProduct("hydrolysis", "Hydrolysis", null, "cem");
        registerProduct("muffle-furnace", "Muffle Furnace", "https://www.harriergroups.com/muffle-furnace/", "harrier");
        registerProduct("tubular-furnace", "Tubular Furnace", null, "harrier");
        registerProduct("annealing-furnace", "Annealing Furnace", null, "harrier");
        registerProduct("split-tube-furnace", "Split Tube Furnace", null, "harrier");
        registerProduct("spin-coating", "Spin Coating", null, "harrier");
        registerProduct("analytical-balance", "Analytical Balance", "https://www.mt.com/in/en/home/products/Laboratory_Weighing_Solutions", "mettler-toledo");
        registerProduct("semi-micro-balance", "Semi Micro Balance", null, "mettler-toledo");
        registerProduct("micro-balance", "Micro Balance", null, "mettler-toledo");
        registerProduct("ultra-micro-balance", "Ultra Micro Balance", null, "mettler-toledo");
        registerProduct("halogen-moisture-balance", "Halogen Moisture Balance", null, "mettler-toledo");
        registerProduct("precision-balance", "Precision Balance", null, "mettler-toledo");
        registerProduct("ph-conductivity-ion", "pH meter, Conductivity Meter, Ion Meter", "https://www.mt.com/in/en/home/products/Laboratory_Analytics_Browse", "mettler-toledo");
        registerProduct("refractometer-density", "Refractometer, Density Meter", null, "mettler-toledo");
        registerProduct("auto-titration-kf", "Auto titration System, Karl-Fisher Titrator", null, "mettler-toledo");
        registerProduct("material-characterization", "Material Characterization Equipment", "https://www.mt.com/in/en/home/products/Laboratory_Analytics_Browse", "mettler-toledo");
        registerProduct("tga-dsc", "TGA DSC", null, "mettler-toledo");
        registerProduct("gas-generator", "Nitrogen/Hydrogen/Zero Air Gas Generator", "https://www.peakscientific.com/products/", "peak-scientific");
        registerProduct("liquid-nitrogen-plant", "Liquid Nitrogen Plant: Lab Scale to Pilot Scale", "https://www.noblegencryogenics.com/", "peak-scientific");
        registerProduct("micro-raman", "Micro Raman Spectroscopy", "https://www.horiba.com/ind/scientific/", "horiba");
        registerProduct("raman-spectroscopy", "Raman Spectroscopy System", null, "horiba");
        registerProduct("fluorescence-spectrophotometer", "Fluorescence Spectrophotometer", null, "horiba");
        registerProduct("icp-oes-horiba", "ICP-OES", null, "horiba");
        registerProduct("xrf", "X-Ray Fluorescence", null, "horiba");
        registerProduct("sulfur-in-oil", "Sulfur in Oil", null, "horiba");
        registerProduct("particle-size-analyzer", "Particle Size Analyzer", null, "horiba");

        registerProduct("lab-plasticware", "Laboratory Grade Plasticware", "http://www.axivasichem.com/pcr-consumables.aspx", "axi-bio");
        registerProduct("high-grade-plasticware", "All range of High Grade Laboratory Plasticware", "https://www.corning.com/in/en/products/life-sciences/products/cell-Culture.html", "corning");
        registerProduct("cell-culture-solutions", "Cell Culture Solutions", null, "corning");
        registerProduct("complete-glassware", "Complete Laboratory Glassware", "https://www.eiscoindustrial.com/collections/glassware", "eisco-labglass");
        registerProduct("borosilicate-glassware", "3.3 Borosilicate Material", null, "eisco-labglass");
        registerProduct("compliant-glassware", "ISO/DIN/ASTM/USP Compliant", null, "eisco-labglass");
        registerProduct("class-ab-glassware", "Available in Class A & B Category", null, "eisco-labglass");
        registerProduct("filter-papers", "Filter Papers", null, "axi-bio");
        registerProduct("hplc-columns", "HPLC Columns", null, null);
        registerProduct("aliquote-biotech", "Aliquote Biotech", null, null);
        registerProduct("assay-kits", "Assay Kits", null, null);
        registerProduct("cuvettes", "Cuvettes (Spectrophotometer)", null, null);
        registerProduct("small-lab-equipment", "Small Lab Equipments", null, "ettor-darvi");
        registerProduct("chemistry-lab-accessories", "Chemistry Lab Accessories", null, "ettor-darvi");
        registerProduct("emery-paper", "Emery Paper & Accessories", "https://en.kovax.com/lineup/sheet-category/", null);
        registerProduct("safety-masks", "Safety Masks", null, null);
    }

    private void registerBrand(String slug, String name, List<String> productSlugs) {
        brandsBySlug.put(slug, new Brand(name, slug, productSlugs));
    }

    private void registerBrands() {
        registerBrand("asv-analytical", "ASV Analytical Pvt. Ltd.", List.of("lab-water-purification"));
        registerBrand("axi-bio", "Axi Bio (Axiva Scichem Pvt. Ltd.)", List.of("filtration-assembly", "lab-plasticware", "filter-papers"));
        registerBrand("brand-scientific", "Brand Scientific India Pvt. Ltd.", List.of("liquid-handling-system", "zero-burette", "bottle-top-dispenser", "manual-micropipette", "electronic-micropipette", "pipette-controller", "stepper-pipette"));
        registerBrand("corning", "Corning Technologies India Pvt. Ltd.", List.of("corning-lse-labnet", "bench-top-small-equipment", "high-grade-plasticware", "cell-culture-solutions"));
        registerBrand("ettor-darvi", "Ettor Darvi Pvt. Ltd.", List.of("bench-top-safety-equipment", "biosafety-cabinet", "laminar-air-flow", "water-bath", "autoclave", "hot-air-oven", "bod-incubator", "small-lab-equipment", "chemistry-lab-accessories"));
        registerBrand("samarth-electronics", "Samarth Electronics", List.of("ultrasonic-bath", "shaking-water-bath"));
        registerBrand("trufrost", "Trufrost India Pvt. Ltd.", List.of("lab-refrigerator", "deep-freezer-20", "dual-temp-freezer", "ultra-low-freezer", "cold-room", "ice-flaking-machine"));
        registerBrand("ugaiya-biosciences", "Ugaiya Biosciences", List.of("centrifuges", "liquid-nitrogen-container", "glassware-washer"));
        registerBrand("analytik-jena", "Analytik Jena", List.of("aas-system", "icp-oes", "icp-ms", "lc-icp-ms", "toc-analyser", "cnsx", "aox"));
        registerBrand("anton-paar", "Anton Paar", List.of("rotation-viscometer", "rheometer", "xrd", "bet-analyser", "indentation-system"));
        registerBrand("bikai-japan", "Bikai Japan", List.of("uv-vis-spectrophotometer", "gc-system", "hplc-system", "gc-ms-system"));
        registerBrand("buchi", "Buchi India Pvt. Ltd.", List.of("rota-vapor", "lyophilization", "uv-vis-nir-portable", "uv-vis-nir-benchtop", "melting-point", "nitrogen-evaporation", "auto-kjeldahl", "vacuum-pump", "spray-drying", "water-circulator-chiller"));
        registerBrand("cem", "CEM Scientific India Pvt. Ltd.", List.of("microwave-digestion", "microwave-synthesis", "microwave-peptide", "microwave-fat-analyzer", "solvent-extractor", "protein-analyzer", "sulfated-ashing", "hydrolysis"));
        registerBrand("harrier", "Harrier Enterprises", List.of("muffle-furnace", "tubular-furnace", "annealing-furnace", "split-tube-furnace", "spin-coating"));
        registerBrand("mettler-toledo", "Mettler Toledo", List.of("analytical-balance", "semi-micro-balance", "micro-balance", "ultra-micro-balance", "halogen-moisture-balance", "precision-balance", "ph-conductivity-ion", "refractometer-density", "auto-titration-kf", "melting-point", "material-characterization", "tga-dsc"));
        registerBrand("peak-scientific", "Peak Scientific", List.of("gas-generator", "liquid-nitrogen-plant"));
        registerBrand("horiba", "Horiba India Pvt. Ltd.", List.of("micro-raman", "raman-spectroscopy", "fluorescence-spectrophotometer", "icp-oes-horiba", "xrf", "sulfur-in-oil", "particle-size-analyzer"));
        registerBrand("eisco-labglass", "Eisco Labglass", List.of("complete-glassware", "borosilicate-glassware", "compliant-glassware", "class-ab-glassware"));
    }

    private List<Category> buildGeneralLabCategories() {
        return List.of(
                cat("Water Purification", "lab-water-purification"),
                cat("Liquid Handling", "liquid-handling-system", "zero-burette", "bottle-top-dispenser", "manual-micropipette", "electronic-micropipette", "pipette-controller", "stepper-pipette"),
                cat("Filtration", "filtration-assembly"),
                cat("Centrifugation", "centrifuges"),
                cat("Temperature Control", "water-bath", "shaking-water-bath", "ultrasonic-bath", "hot-air-oven", "bod-incubator"),
                cat("Sterilization", "autoclave"),
                cat("Cold Storage", "lab-refrigerator", "deep-freezer-20", "dual-temp-freezer", "ultra-low-freezer", "cold-room", "ice-flaking-machine", "liquid-nitrogen-container"),
                cat("Laboratory Safety", "biosafety-cabinet", "laminar-air-flow"),
                cat("Cleaning & Washing", "glassware-washer"),
                cat("Bench-top Laboratory Equipment", "corning-lse-labnet", "bench-top-safety-equipment", "bench-top-small-equipment")
        );
    }

    private List<Category> buildAnalyticalCategories() {
        return List.of(
                cat("Spectroscopy", "aas-system", "icp-oes", "icp-ms", "lc-icp-ms", "uv-vis-spectrophotometer", "uv-vis-nir-portable", "uv-vis-nir-benchtop", "micro-raman", "raman-spectroscopy", "fluorescence-spectrophotometer", "icp-oes-horiba", "xrf"),
                cat("Chromatography", "gc-system", "hplc-system", "gc-ms-system"),
                cat("Elemental & Chemical Analysis", "toc-analyser", "cnsx", "aox", "auto-kjeldahl", "protein-analyzer", "sulfated-ashing", "hydrolysis", "sulfur-in-oil"),
                cat("Material Characterization", "xrd", "bet-analyser", "indentation-system", "material-characterization", "tga-dsc", "particle-size-analyzer", "spin-coating"),
                cat("Physical Testing & Measurement", "rotation-viscometer", "rheometer", "ph-conductivity-ion", "refractometer-density", "auto-titration-kf", "melting-point"),
                cat("Sample Preparation", "rota-vapor", "lyophilization", "nitrogen-evaporation", "microwave-digestion", "microwave-synthesis", "microwave-peptide", "microwave-fat-analyzer", "solvent-extractor", "vacuum-pump", "spray-drying", "water-circulator-chiller"),
                cat("Thermal Equipment", "muffle-furnace", "tubular-furnace", "annealing-furnace", "split-tube-furnace"),
                cat("Laboratory Weighing", "analytical-balance", "semi-micro-balance", "micro-balance", "ultra-micro-balance", "halogen-moisture-balance", "precision-balance"),
                cat("Gas Generation & Cryogenics", "gas-generator", "liquid-nitrogen-plant")
        );
    }

    private List<Category> buildConsumableCategories() {
        return List.of(
                cat("Laboratory Plasticware", "lab-plasticware", "high-grade-plasticware", "cell-culture-solutions"),
                cat("Laboratory Glassware", "complete-glassware", "borosilicate-glassware", "compliant-glassware", "class-ab-glassware"),
                cat("Filtration & Separation", "filter-papers", "hplc-columns"),
                cat("Cell Culture & Life Science", "aliquote-biotech", "assay-kits"),
                cat("Spectroscopy Accessories", "cuvettes"),
                cat("Laboratory Accessories", "small-lab-equipment", "chemistry-lab-accessories", "emery-paper"),
                cat("Safety Consumables", "safety-masks")
        );
    }

    private Category cat(String name, String... slugs) {
        List<ProductLink> products = Arrays.stream(slugs)
                .map(productsBySlug::get)
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
        return new Category(name, products);
    }

    public List<Category> getGeneralLabCategories() { return generalLabCategories; }
    public List<Category> getAnalyticalCategories() { return analyticalCategories; }
    public List<Category> getConsumableCategories() { return consumableCategories; }
    public List<Brand> getAllBrands() { return allBrands; }

    public Optional<ProductLink> getProduct(String slug) {
        return Optional.ofNullable(productsBySlug.get(slug));
    }

    public Optional<Brand> getBrand(String slug) {
        return Optional.ofNullable(brandsBySlug.get(slug));
    }

    public List<ProductLink> getProductsForBrand(String brandSlug) {
        return getBrand(brandSlug)
                .map(b -> b.productSlugs().stream()
                        .map(productsBySlug::get)
                        .filter(Objects::nonNull)
                        .collect(Collectors.toList()))
                .orElse(List.of());
    }

    public List<Brand> getBrandsForProduct(String productSlug) {
        return brandsBySlug.values().stream()
                .filter(b -> b.productSlugs().contains(productSlug))
                .collect(Collectors.toList());
    }

    public List<SearchResult> search(String query) {
        if (query == null || query.isBlank()) return List.of();
        String q = query.trim().toLowerCase();

        List<SearchResult> results = new ArrayList<>();

        productsBySlug.values().forEach(p -> {
            if (matchesInitials(p.name(), q) || p.name().toLowerCase().contains(q)) {
                results.add(new SearchResult("product", p.name(), p.slug(), "/product/" + p.slug()));
            }
        });

        brandsBySlug.values().forEach(b -> {
            if (matchesInitials(b.name(), q) || b.name().toLowerCase().contains(q)) {
                results.add(new SearchResult("brand", b.name(), b.slug(), "/brand/" + b.slug()));
            }
        });

        return results.stream().distinct().limit(12).collect(Collectors.toList());
    }

    private boolean matchesInitials(String text, String query) {
        String initials = Stream.of(text.split("\\s+"))
                .filter(w -> !w.isEmpty())
                .map(w -> w.substring(0, 1).toLowerCase())
                .collect(Collectors.joining());
        return initials.startsWith(query) || text.toLowerCase().startsWith(query);
    }
}
