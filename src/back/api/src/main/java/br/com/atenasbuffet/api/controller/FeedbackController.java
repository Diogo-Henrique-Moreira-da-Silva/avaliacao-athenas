package br.com.atenasbuffet.api.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.atenasbuffet.api.model.Feedback;
import br.com.atenasbuffet.api.model.Formulario;
import br.com.atenasbuffet.api.repository.FeedbackRepository;
import br.com.atenasbuffet.api.repository.FormularioRepository;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private FormularioRepository formularioRepository; // Injeção do FormularioRepository

    // Endpoint para salvar feedback
    @PostMapping
    public ResponseEntity<Feedback> salvarFeedback(@RequestBody Feedback feedback) {
        try {
            Feedback novoFeedback = feedbackRepository.save(feedback);
            return ResponseEntity.status(HttpStatus.CREATED).body(novoFeedback);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Endpoint para buscar todos os feedbacks
    @GetMapping
    public ResponseEntity<?> listarFeedbacks() {
        try {
            return ResponseEntity.ok(feedbackRepository.findAll());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Endpoint para buscar feedback por ID
    @GetMapping("/{id}")
    public ResponseEntity<Feedback> buscarFeedbackPorId(@PathVariable Long id) {
        Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
        return feedbackOpt.map(ResponseEntity::ok)
                          .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // Endpoint para deletar feedback por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletarFeedback(@PathVariable Long id) {
        if (feedbackRepository.existsById(id)) {
            feedbackRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Feedback não encontrado.");
        }
    }

    // Endpoint para adicionar uma resposta ao feedback e atualizar o idEvento
    @PostMapping("/{id}/responder")
    public ResponseEntity<?> responderFeedback(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        Optional<Feedback> feedbackOpt = feedbackRepository.findById(id);
        if (feedbackOpt.isPresent()) {
            Feedback feedback = feedbackOpt.get();
            feedback.setRespostaBuffet((String) payload.get("resposta"));

            // Verifica se o payload contém o idEvento e atualiza se disponível
            if (payload.get("idEvento") != null) {
                Long idEvento = Long.valueOf(payload.get("idEvento").toString());
                feedback.setIdEvento(idEvento);
            }

            feedbackRepository.save(feedback);
            return ResponseEntity.ok("Resposta enviada com sucesso.");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Feedback não encontrado.");
        }
    }

    // Endpoint para buscar feedback por ID do evento
    @GetMapping("/evento/{idEvento}")
    public ResponseEntity<Feedback> buscarFeedbackPorIdEvento(@PathVariable Long idEvento) {
        Optional<Feedback> feedbackOpt = feedbackRepository.findByIdEvento(idEvento);
        return feedbackOpt.map(ResponseEntity::ok)
                          .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // Endpoint para obter o ID do buffet associado ao evento
    @GetMapping("/{idEvento}/buffet")
    public ResponseEntity<Long> obterIdBuffetDoEvento(@PathVariable Long idEvento) {
        Optional<Formulario> formularioOpt = formularioRepository.findById(idEvento);
        return formularioOpt.map(formulario -> ResponseEntity.ok(formulario.getIdBuffet()))
                            .orElse(ResponseEntity.notFound().build());
    }
}
