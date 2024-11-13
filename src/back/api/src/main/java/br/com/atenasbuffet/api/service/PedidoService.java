package br.com.atenasbuffet.api.service;

import br.com.atenasbuffet.api.model.Evento;
import br.com.atenasbuffet.api.model.Menu;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;

@Service
public class PedidoService {

    public Evento getDetalhesEvento(String cliente) {
        return new Evento(cliente, LocalTime.of(20, 0), LocalDate.of(2024, 11, 15), "Formatura", "00000-000", 5, 100);
    }

    public Menu getDetalhesMenu(String cliente) {
        return new Menu(cliente, "Sem glúten", 1200, 100);
    }
}
