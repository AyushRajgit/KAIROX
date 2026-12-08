package in.kairox.backend.repository;

import in.kairox.backend.entity.conversation_entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    Optional<ChatMessage> findById(Long id);

    Optional<ChatMessage> findByConversation_Email(String email);

    List<ChatMessage> findAllByIdOrderByCreatedAtAsc(Long id);

    Optional<List<ChatMessage>> findAllByConversation_IdOrderByCreatedAtAsc(Long id);
}
