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
@CrossOrigin(origins = "*") // Ajuste conforme necessário
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepository;

    // Endpoint para salvar o feedback
    @PostMapping
    public ResponseEntity<String> salvarFeedback(@RequestBody FeedbackDTO feedbackDTO) {
        Feedback feedback = new Feedback(
                null, // ID será gerado automaticamente pelo banco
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

    // Endpoint para listar todos os feedbacks
    @GetMapping
    public ResponseEntity<List<Feedback>> listarFeedbacks() {
        List<Feedback> feedbacks = feedbackRepository.findAll();
        return ResponseEntity.ok(feedbacks);
    }
}
