package br.com.atenasbuffet.api.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;

public class FormularioDTO {
    @NotEmpty(message = "Tipo de evento é obrigatório")
    private String tipoEvento;

    @NotEmpty(message = "Data é obrigatória")
    private String data;

    @NotEmpty(message = "Horário é obrigatório")
    private String horario;

    @Pattern(regexp = "\\d{5}-\\d{3}", message = "CEP inválido")
    private String cep;

    @NotEmpty(message = "Logradouro é obrigatório")
    private String logradouro;

    @NotEmpty(message = "Número é obrigatório")
    private String numero;

    @NotEmpty(message = "Bairro é obrigatório")
    private String bairro;

    @NotEmpty(message = "Estado é obrigatório")
    private String estado;

    @NotEmpty(message = "Cidade é obrigatória")
    private String cidade;

    @NotEmpty(message = "Duração do evento é obrigatória")
    private String duracao;

    @Min(value = 1, message = "Número de convidados deve ser no mínimo 1")
    private int numeroConvidados;

    private boolean precisaOrcamentoMenu;

    private boolean precisaEquipamento;

    @DecimalMin(value = "0.0", inclusive = false, message = "Orçamento máximo deve ser maior que zero")
    private double orcamentoMaximo;

    private String outrosServicos;

    private String temaEvento;

    public String getTipoEvento() {
        return tipoEvento;
    }

    public void setTipoEvento(String tipoEvento) {
        this.tipoEvento = tipoEvento;
    }

    public String getData() {
        return data;
    }

    public void setData(String data) {
        this.data = data;
    }

    public String getHorario() {
        return horario;
    }

    public void setHorario(String horario) {
        this.horario = horario;
    }

    public String getCep() {
        return cep;
    }

    public void setCep(String cep) {
        this.cep = cep;
    }

    public String getLogradouro() {
        return logradouro;
    }

    public void setLogradouro(String logradouro) {
        this.logradouro = logradouro;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public String getBairro() {
        return bairro;
    }

    public void setBairro(String bairro) {
        this.bairro = bairro;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getCidade() {
        return cidade;
    }

    public void setCidade(String cidade) {
        this.cidade = cidade;
    }

    public String getDuracao() {
        return duracao;
    }

    public void setDuracao(String duracao) {
        this.duracao = duracao;
    }

    public int getNumeroConvidados() {
        return numeroConvidados;
    }

    public void setNumeroConvidados(int numeroConvidados) {
        this.numeroConvidados = numeroConvidados;
    }

    public boolean isPrecisaOrcamentoMenu() {
        return precisaOrcamentoMenu;
    }

    public void setPrecisaOrcamentoMenu(boolean precisaOrcamentoMenu) {
        this.precisaOrcamentoMenu = precisaOrcamentoMenu;
    }

    public boolean isPrecisaEquipamento() {
        return precisaEquipamento;
    }

    public void setPrecisaEquipamento(boolean precisaEquipamento) {
        this.precisaEquipamento = precisaEquipamento;
    }

    public double getOrcamentoMaximo() {
        return orcamentoMaximo;
    }

    public void setOrcamentoMaximo(double orcamentoMaximo) {
        this.orcamentoMaximo = orcamentoMaximo;
    }

    public String getOutrosServicos() {
        return outrosServicos;
    }

    public void setOutrosServicos(String outrosServicos) {
        this.outrosServicos = outrosServicos;
    }

    public String getTemaEvento() {
        return temaEvento;
    }

    public void setTemaEvento(String temaEvento) {
        this.temaEvento = temaEvento;
    } 
}
