package com.example.Login;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*") // Permitir requisições de qualquer origem 
@RestController
@RequestMapping("/api/auth")
public class LoginController {

    // Lista para armazenar usuários cadastrados (em memória)
    private final List<UserRegistration> registeredUsers = new ArrayList<>();

    // Endpoint para autenticação de login
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> authenticate(@RequestBody UserCredentials credentials) {
        Map<String, String> response = new HashMap<>();

        // Verifica se o usuário com email, senha e identificador fornecidos existe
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

    // Endpoint para cadastro de usuário
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody UserRegistration registration) {
        Map<String, String> response = new HashMap<>();

        // Verifica se o email já foi utilizado por outro usuário
        boolean emailExists = registeredUsers.stream()
                .anyMatch(user -> user.getEmail().equals(registration.getEmail()));

        if (emailExists) {
            response.put("message", "Este email já está cadastrado.");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        // Adiciona o usuário à lista de cadastrados
        registeredUsers.add(registration);
        response.put("message", "Usuário cadastrado com sucesso!");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
