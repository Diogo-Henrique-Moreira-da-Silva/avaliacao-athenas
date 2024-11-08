package br.com.atenasbuffet.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Menu {
    private String cliente;
    private String restricoesAlimentares;
    private int numPratos;
    private int numConvidados;

    public double getPratosPorConvidado() {
        return numConvidados > 0 ? (double) numPratos / numConvidados : 0;
    }

    public boolean hasRestricoes() {
        return restricoesAlimentares != null && !restricoesAlimentares.isEmpty();
    }
}

