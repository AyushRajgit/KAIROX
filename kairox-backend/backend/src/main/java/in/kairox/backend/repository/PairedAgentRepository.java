package in.kairox.backend.repository;

import in.kairox.backend.entity.localAgent_entity.PairedAgent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PairedAgentRepository extends JpaRepository<PairedAgent,Long> {

    Optional<PairedAgent> findByDeviceTokenHashAndActiveTrue(String deviceTokenHash);

    Optional<PairedAgent> findByIdAndUser_IdAndActiveTrue(Long id, Long userId);
}
