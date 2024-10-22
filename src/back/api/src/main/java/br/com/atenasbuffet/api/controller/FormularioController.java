package br.com.atenasbuffet.api.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.atenasbuffet.api.dto.FormularioDTO;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/formulario")
public class FormularioController {
    public ResponseEntity<String> salvarFormulario(@RequestBody FormularioDTO formulario) {
        return ResponseEntity.ok("Formulário salvo com sucesso!" + formulario);
    }
}
