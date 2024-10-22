package br.com.atenasbuffet.api.service;

import org.springframework.stereotype.Service;

@Service
public class OrcamentoService {
    public String aceitarOrcamento(Long clienteId) {
        return "Orçamento aceito para o cliente " + clienteId;
    }

    public String negarOrcamento(Long clienteId) {
        return "Orçamento negado para o cliente " + clienteId;
    }
}
