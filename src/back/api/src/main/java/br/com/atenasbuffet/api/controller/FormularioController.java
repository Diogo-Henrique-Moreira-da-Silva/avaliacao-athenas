package br.com.atenasbuffet.api.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.atenasbuffet.api.dto.FormularioDTO;
import br.com.atenasbuffet.api.model.Formulario;
import br.com.atenasbuffet.api.repository.FormularioRepository;

@CrossOrigin(origins = "*") 
@RestController
@RequestMapping("/api/formularios")
public class FormularioController {

    private static final Logger logger = LoggerFactory.getLogger(FormularioController.class);

    @Autowired
    private FormularioRepository formularioRepository;

    @PostMapping("/criar")
    public String criarFormulario(@RequestBody FormularioDTO formularioDTO,
                                  @RequestParam("idBuffet") Long idBuffet,
                                  @RequestHeader("userId") Long idCliente) {

        Formulario formulario = new Formulario();
        
        formulario.setTipoEvento(formularioDTO.getTipoEvento());
        formulario.setDataEvento(formularioDTO.getData());
        formulario.setHorario(formularioDTO.getHorario());
        formulario.setDuracaoEvento(formularioDTO.getDuracao());
        formulario.setNumeroConvidados(formularioDTO.getNumeroConvidados());
        formulario.setCep(formularioDTO.getCep());
        formulario.setLogradouro(formularioDTO.getLogradouro());
        formulario.setNumero(formularioDTO.getNumero());
        formulario.setComplemento(formularioDTO.getComplemento());
        formulario.setEstado(formularioDTO.getEstado());
        formulario.setBairro(formularioDTO.getBairro());
        formulario.setCidade(formularioDTO.getCidade());
        formulario.setPrecisaOrcamentoMenu(formularioDTO.isPrecisaOrcamentoMenu());
        formulario.setEquipamento(formularioDTO.getEquipamento());
        formulario.setOrcamentoMaximo(formularioDTO.getOrcamentoMaximo());
        
        String outrosServicosConcatenados = String.join(", ", formularioDTO.getOutrosServicos());
        formulario.setOutrosServicos(outrosServicosConcatenados);

        formulario.setIdCliente(idCliente);
        formulario.setIdBuffet(idBuffet);

        formularioRepository.save(formulario);

        logger.info("Formulário de evento criado com sucesso para cliente ID {} e buffet ID {}", idCliente, idBuffet);
        
        return "Formulário de evento criado com sucesso!";
    }  
}
