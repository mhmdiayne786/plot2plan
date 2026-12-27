package com.plot2plan.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {


@GetMapping("/")
public String home() {
    return "index";
}

@GetMapping("/dashboard")
public String dashboard() {
    return "dashboard";
}

@GetMapping("/customize")
public String customize() {
    return "customize";
}

@GetMapping("/exterior")
public String exterior() {
    return "exterior";
}

@GetMapping("/interior")
public String interior() {
    return "interior";
}

@GetMapping("/login")
public String login() {
    return "login";
}

@GetMapping("/register")
public String register() {
    return "register";
}

@GetMapping("/upload")
public String upload() {
    return "upload";
}

@GetMapping("/designs")
public String designs() {
    return "designs";
}

@GetMapping("/materials")
public String materials() {
    return "materials";
}

@GetMapping("/designers")
public String designers() {
    return "designers";
}

@GetMapping("/about")
public String about() {
    return "about";
}

@GetMapping("/contact")
public String contact() {
    return "contact";
}

}
