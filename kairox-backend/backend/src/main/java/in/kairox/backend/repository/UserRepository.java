package in.kairox.backend.repository;

import in.kairox.backend.entity.authentication_entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserAuth,Long> {

    Optional<UserAuth> findByEmail(String email);

    boolean existsByEmail(String email);
}
