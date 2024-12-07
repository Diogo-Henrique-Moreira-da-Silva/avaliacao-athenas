package br.com.atenasbuffet.api.controller;

import br.com.atenasbuffet.api.model.Menu;
import br.com.atenasbuffet.api.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    @GetMapping("/ultimo")
public Menu obterUltimoMenu() {
    List<Menu> menus = service.listarTodos();
    return menus.isEmpty() ? null : menus.get(menus.size() - 1);
}
}
