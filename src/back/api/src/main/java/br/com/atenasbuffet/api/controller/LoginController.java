package br.com.atenasbuffet.api.controller;

import java.util.ArrayList;  // Import necessário
import java.util.HashMap;  // Import necessário
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.atenasbuffet.api.model.UserCredentials;
import br.com.atenasbuffet.api.model.UserRegistration;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class LoginController {

    private final List<UserRegistration> registeredUsers = new ArrayList<>();

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody UserRegistration registration) {
        Map<String, String> response = new HashMap<>();

        boolean emailExists = registeredUsers.stream()
                .anyMatch(user -> user.getEmail().equals(registration.getEmail()));

        if (emailExists) {
            response.put("message", "Este email já está cadastrado.");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        registeredUsers.add(registration);
        response.put("message", "Usuário cadastrado com sucesso!");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody UserCredentials credentials) {
        Map<String, String> response = new HashMap<>();

        boolean validUser = registeredUsers.stream()
                .anyMatch(user -> user.getEmail().equals(credentials.getEmail()) &&
                        user.getSenha().equals(credentials.getPassword()) &&
                        user.getIdentificador().equals(credentials.getIdentificador()));

        if (validUser) {
            response.put("message", "Login bem-sucedido!");
            return ResponseEntity.ok(response);
        } else {
            response.put("message", "Credenciais ou identificador inválidos.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }
}
