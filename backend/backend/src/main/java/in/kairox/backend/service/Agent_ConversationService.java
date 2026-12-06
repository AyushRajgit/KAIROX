package in.kairox.backend.service;

import in.kairox.backend.dto.response.ConversationResponseDTO;
import in.kairox.backend.dto_mapper.ConversationMapper;
import in.kairox.backend.entity.conversation_entity.Conversation;
import in.kairox.backend.repository.ChatMessageRepository;
import in.kairox.backend.repository.ConversationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class Agent_ConversationService {

    private ConversationRepository conversationRepository;
    private ChatMessageRepository chatMessageRepository;
    private ConversationMapper conversationMapper;

    @Autowired
    public Agent_ConversationService(ConversationRepository conversationRepository, ChatMessageRepository chatMessageRepository, ConversationMapper conversationMapper) {
        this.conversationRepository = conversationRepository;
        this.chatMessageRepository = chatMessageRepository;
        this.conversationMapper = conversationMapper;
    }

    public ConversationResponseDTO saveConversation(Conversation conversation) {
        Optional<Conversation> currentConversation = conversationRepository.save(conversation);

        if (!currentConversation.isPresent()) {
            throw new RuntimeException("Unable to save conversation");
        }

        ConversationResponseDTO conversationResponseDTO = conversationMapper.mapToConversationResponseDTO(currentConversation.get());
        return conversationResponseDTO;
    }

    public List<ConversationResponseDTO> fetchAllConversation(String email) {
        Optional<List<Conversation>> conversation = conversationRepository.findAllByEmail(email);

        if (!conversation.isPresent()) {
            throw new RuntimeException("Conversation not found for email : " + email);
        }

        List<ConversationResponseDTO> conversationResponseDTO = conversationMapper.mapToConversationResponseList(conversation.get());

        return conversationResponseDTO;
    }

    public ConversationResponseDTO fetchConversationById(Long id) {
        Optional<Conversation> conversation = conversationRepository.findById(id);

        if (!conversation.isPresent()) {
            throw new RuntimeException("Conversation not found for id : " + id);
        }

        ConversationResponseDTO conversationResponseDTO = conversationMapper.mapToConversationResponseDTO(conversation.get());
        return conversationResponseDTO;
    }
}
