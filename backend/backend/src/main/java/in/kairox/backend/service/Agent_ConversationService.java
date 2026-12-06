package in.kairox.backend.service;

import in.kairox.backend.repository.ChatMessageRepository;
import in.kairox.backend.repository.ConversationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class Agent_ConversationService {

    private ConversationRepository conversationRepository;
    private ChatMessageRepository chatMessageRepository;

    public Agent_ConversationService(ConversationRepository conversationRepository, ChatMessageRepository chatMessageRepository) {
        this.conversationRepository = conversationRepository;
        this.chatMessageRepository = chatMessageRepository;
    }


}
