package br.com.atenasbuffet.api.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.com.atenasbuffet.api.dto.FormularioDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@RestController
@RequestMapping("/api/formulario")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FormularioController {

    private int id;
    private String tipoEvento;
    private LocalDate data;
    private LocalTime horario;
    private int duracao;
    private int numeroConvidados;

    private String cep;
    private String logradouro;
    private String numero;
    private String complemento;
    private String estado;
    private String bairro;
    private String cidade;

    private boolean precisaOrcamentoMenu;
    private boolean precisaEquipamentoEstrutura;
    private double orcamentoMaximo;
    private String[] outrosServicos;

    @PostMapping
    public ResponseEntity<String> salvarFormulario(@RequestBody FormularioDTO formulario) {
        return ResponseEntity.ok("Formulário salvo com sucesso! " + formulario);
    }

    public void exibirDetalhesEvento() {
        System.out.println("Evento ID: " + id);
        System.out.println("Tipo de Evento: " + tipoEvento);
        System.out.println("Data: " + data);
        System.out.println("Horário: " + horario);
        System.out.println("Duração: " + duracao + " horas");
        System.out.println("Número de Convidados: " + numeroConvidados);
        System.out.println("Endereço: " + logradouro + ", " + numero + ", " + complemento + ", " + bairro + ", " + cidade + " - " + estado);
        System.out.println("CEP: " + cep);
        System.out.println("Precisa de Orçamento para Menu? " + (precisaOrcamentoMenu ? "Sim" : "Não"));
        System.out.println("Precisa de Equipamento/Estrutura? " + (precisaEquipamentoEstrutura ? "Sim" : "Não"));
        System.out.println("Orçamento Máximo: " + orcamentoMaximo);
        System.out.print("Outros Serviços: ");
        for (String servico : outrosServicos) {
            System.out.print(servico + " ");
        }
        System.out.println();
    }
}
