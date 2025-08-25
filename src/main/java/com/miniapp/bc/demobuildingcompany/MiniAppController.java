package com.miniapp.bc.demobuildingcompany;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MiniAppController {

    // Отдаёт index.html для Mini App
    @GetMapping("/miniapp")
    public String miniApp() {
        // Spring Boot автоматически отдаёт index.html из /miniapp благодаря static-locations
        return "forward:/index.html";
    }
}