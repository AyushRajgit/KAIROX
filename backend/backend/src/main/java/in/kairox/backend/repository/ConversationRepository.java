package in.kairox.backend.repository;

import in.kairox.backend.entity.conversation_entity.Conversation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, Long> {
    Optional<Conversation> findById(Long id);

    Optional<Conversation> findByEmail(String email);

    Optional<List<Conversation>> findAllByEmail(String email);

    Optional<Conversation> save(Conversation conversation);
}
