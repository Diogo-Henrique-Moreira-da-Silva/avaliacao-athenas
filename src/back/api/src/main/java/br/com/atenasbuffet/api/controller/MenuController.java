package br.com.atenasbuffet.api.controller;

import br.com.atenasbuffet.api.model.Menu;
import br.com.atenasbuffet.api.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*")
public class MenuController {

    @Autowired
    private MenuService service;

    @PostMapping
    public Menu salvarMenu(@RequestBody Menu menu) {
        return service.salvar(menu);
    }

    @GetMapping
    public List<Menu> listarMenus() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Menu obterMenuPorId(@PathVariable Long id) {
        return service.obterPorId(id)
                .orElseThrow(() -> new NoSuchElementException("Menu não encontrado com ID: " + id));
    }
}
