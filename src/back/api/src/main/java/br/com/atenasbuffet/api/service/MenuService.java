package br.com.atenasbuffet.api.service;

import br.com.atenasbuffet.api.model.MenuItem;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class MenuService {

    public List<MenuItem> getEntradas() {
        return Arrays.asList(
                new MenuItem("Salada Caesar", "Alface romana, parmesão e molho caesar", "entrada"),
                new MenuItem("Bruschetta", "Pão com tomate e manjericão", "entrada")
        );
    }

    public List<MenuItem> getPratosPrincipais() {
        return Arrays.asList(
                new MenuItem("Filé Mignon", "Filé ao molho madeira com arroz", "prato principal"),
                new MenuItem("Salmão Grelhado", "Salmão com legumes ao vapor", "prato principal")
        );
    }

    public List<MenuItem> getAcompanhamentos() {
        return Arrays.asList(
                new MenuItem("Arroz Branco", "Arroz branco soltinho", "acompanhamento"),
                new MenuItem("Batata Frita", "Batata frita crocante", "acompanhamento")
        );
    }

    public List<MenuItem> getBebidas() {
        return Arrays.asList(
                new MenuItem("Suco de Laranja", "Suco de laranja natural", "bebida"),
                new MenuItem("Refrigerante", "Coca-cola, Sprite", "bebida")
        );
    }

    public List<MenuItem> getSobremesas() {
        return Arrays.asList(
                new MenuItem("Pudim", "Pudim de leite condensado", "sobremesa"),
                new MenuItem("Torta de Limão", "Torta de limão com chantilly", "sobremesa")
        );
    }
}
