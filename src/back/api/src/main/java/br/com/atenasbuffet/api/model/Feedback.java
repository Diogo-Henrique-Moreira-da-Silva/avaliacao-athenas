package br.com.atenasbuffet.api.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String email;
    private int avaliacaoGarcom;
    private int avaliacaoOrganizacao;
    private int avaliacaoEquipe;
    private int avaliacaoPratos;
    private String comentariosAdicionais;
    private String respostaBuffet;
}
