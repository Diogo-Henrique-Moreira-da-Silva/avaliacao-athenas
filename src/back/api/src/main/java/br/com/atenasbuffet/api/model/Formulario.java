package br.com.atenasbuffet.api.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "formularios")
@Data
public class Formulario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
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
    private String outrosServicos;
}
