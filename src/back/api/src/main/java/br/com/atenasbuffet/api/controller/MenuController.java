package br.com.atenasbuffet.api.controller;

import br.com.atenasbuffet.api.model.MenuItem;
import br.com.atenasbuffet.api.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/menu")
public class MenuController {

    @Autowired
    private MenuService menuService;

    @GetMapping("/entradas")
    public List<MenuItem> getEntradas() {
        return menuService.getEntradas();
    }

    @GetMapping("/pratos-principais")
    public List<MenuItem> getPratosPrincipais() {
        return menuService.getPratosPrincipais();
    }

    @GetMapping("/acompanhamentos")
    public List<MenuItem> getAcompanhamentos() {
        return menuService.getAcompanhamentos();
    }

    @GetMapping("/bebidas")
    public List<MenuItem> getBebidas() {
        return menuService.getBebidas();
    }

    @GetMapping("/sobremesas")
    public List<MenuItem> getSobremesas() {
        return menuService.getSobremesas();
    }
}
