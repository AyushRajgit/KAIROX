package in.kairox.backend.controller;

import in.kairox.backend.dto.request.RegisterUser;
import in.kairox.backend.dto.response.AuthResponse;
import in.kairox.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/kairox/auth")
public class AuthController {

    private final AuthService authService;

    @Autowired
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registerUser(@Valid @RequestBody RegisterUser newUser) throws Exception {
        AuthResponse authResponse = authService.registerNewUser(newUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(authResponse);
    }


}
