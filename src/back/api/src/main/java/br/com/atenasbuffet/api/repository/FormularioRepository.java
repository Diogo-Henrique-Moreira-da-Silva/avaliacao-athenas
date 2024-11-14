package br.com.atenasbuffet.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.atenasbuffet.api.model.Formulario;

@Repository
public interface FormularioRepository extends JpaRepository<Formulario, Long> {
}
