package br.com.atenasbuffet.api.repository;

import br.com.atenasbuffet.api.model.Menu;
import scala.collection.immutable.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {
    List<Menu> findByCategory(String category);
}
