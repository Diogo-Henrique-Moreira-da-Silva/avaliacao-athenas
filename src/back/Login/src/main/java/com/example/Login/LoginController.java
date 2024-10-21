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

@CrossOrigin(origins = "*") // Permitir requisições de qualquer origem (para testes)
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

    // Classe interna para representar as credenciais de login
    public static class UserCredentials {
        private String email;
        private String password;
        private String identificador; // Adicionado

        // Getters e Setters
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }

        public String getIdentificador() { return identificador; }
        public void setIdentificador(String identificador) { this.identificador = identificador; }
    }

    // Classe interna para representar o cadastro de usuário
    public static class UserRegistration {
        private String nome;
        private String email;
        private String senha;
        private String cpf;
        private String cep;
        private String identificador; // Adicionado

        // Getters e Setters
        public String getNome() { return nome; }
        public void setNome(String nome) { this.nome = nome; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getSenha() { return senha; }
        public void setSenha(String senha) { this.senha = senha; }

        public String getCpf() { return cpf; }
        public void setCpf(String cpf) { this.cpf = cpf; }

        public String getCep() { return cep; }
        public void setCep(String cep) { this.cep = cep; }

        public String getIdentificador() { return identificador; }
        public void setIdentificador(String identificador) { this.identificador = identificador; }
    }
}
