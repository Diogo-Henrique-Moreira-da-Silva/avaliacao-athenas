package br.com.atenasbuffet.api.controller;

import br.com.atenasbuffet.api.dto.FeedbackDTO;
import br.com.atenasbuffet.api.model.Feedback;
import br.com.atenasbuffet.api.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:8080") // Ajuste conforme necessário
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @PostMapping("/feedback")
    public ResponseEntity<String> receberFeedback(@RequestBody Feedback feedback) {
        // Processa o feedback
        return ResponseEntity.ok("Feedback recebido com sucesso!");
    }
    @PostMapping
    public ResponseEntity<String> salvarFeedback(@RequestBody FeedbackDTO feedbackDTO) {
        Feedback feedback = new Feedback(
                null,
                feedbackDTO.getNome(),
                feedbackDTO.getEmail(),
                feedbackDTO.getAvaliacaoGarcom(),
                feedbackDTO.getAvaliacaoOrganizacao(),
                feedbackDTO.getAvaliacaoEquipe(),
                feedbackDTO.getAvaliacaoPratos(),
                feedbackDTO.getComentariosAdicionais(),
                feedbackDTO.getRespostaBuffet()
        );

        feedbackRepository.save(feedback);
        return ResponseEntity.ok("Feedback salvo com sucesso!");
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> listarFeedbacks() {
        return ResponseEntity.ok(feedbackRepository.findAll());
    }
}
