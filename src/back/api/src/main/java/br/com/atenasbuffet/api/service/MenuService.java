package br.com.atenasbuffet.api.service;

import br.com.atenasbuffet.api.model.Menu;
import br.com.atenasbuffet.api.repository.MenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {

    @Autowired
    private MenuRepository repository;

    public Menu salvar(Menu menu) {
        return repository.save(menu);
    }

    public List<Menu> listarTodos() {
        return repository.findAll();
    }
    public Optional<Menu> obterPorId(Long id) {
        return repository.findById(id);
    }
    
}
