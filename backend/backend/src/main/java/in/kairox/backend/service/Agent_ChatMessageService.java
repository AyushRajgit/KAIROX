package in.kairox.backend.service;

import in.kairox.backend.dto.response.ChatMessageResponseDTO;
import in.kairox.backend.dto_mapper.ChatMessageMapper;
import in.kairox.backend.entity.conversation_entity.ChatMessage;
import in.kairox.backend.repository.ChatMessageRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class Agent_ChatMessageService {

    private final ChatMessageRepository chatMessageRepository;
    private final ChatMessageMapper chatMessageMapper;

    public Agent_ChatMessageService(ChatMessageRepository chatMessageRepository) {
        this.chatMessageRepository = chatMessageRepository;
        this.chatMessageMapper = new ChatMessageMapper();
    }

    public List<ChatMessageResponseDTO> fetchMessageByConversationId(Long id) {
        Optional<List<ChatMessage>> messages = chatMessageRepository.findAllByConversation_IdOrderByCreatedAtAsc((id));

        if (!messages.isPresent()) {
            throw new RuntimeException("No messages found for conversation id " + id);
        }

        List<ChatMessageResponseDTO> chatMessageResponseDTOS = chatMessageMapper.mapToChatMessageResponseList(messages.get());
        return chatMessageResponseDTOS;
    }
}
