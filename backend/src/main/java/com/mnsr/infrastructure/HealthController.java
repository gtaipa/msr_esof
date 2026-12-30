package com.mnsr.infrastructure;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Camada de infraestrutura (ADR-01): controller REST.
// Serve para confirmar que a API está a funcionar (M4).
@RestController
public class HealthController {

    // GET /health devolve 200 OK com {"status":"UP"}
    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }
}
