package com.Super.jet.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
@RequestMapping("/sec")
public class SecurityController {

    @GetMapping("/csrf")
    public CsrfToken getCsrf(HttpServletRequest request) {
       return (CsrfToken)request.getAttribute("_csrf");
    }


    @GetMapping("/session_id")
    public String index(HttpServletRequest request) {
        return request.getSession().getId();
    }
}
