package br.com.atenasbuffet.api.controller;

import br.com.atenasbuffet.api.model.Evento;
import br.com.atenasbuffet.api.model.Menu;
import br.com.atenasbuffet.api.service.PedidoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    @GetMapping("/evento/{cliente}")
    public Evento getEvento(@PathVariable String cliente) {
        return pedidoService.getDetalhesEvento(cliente);
    }

    @GetMapping("/menu/{cliente}")
    public Menu getMenu(@PathVariable String cliente) {
        return pedidoService.getDetalhesMenu(cliente);
    }
}
