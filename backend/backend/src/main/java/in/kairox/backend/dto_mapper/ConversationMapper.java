package in.kairox.backend.dto_mapper;

import in.kairox.backend.dto.response.ChatMessageResponseDTO;
import in.kairox.backend.dto.response.ConversationResponseDTO;
import in.kairox.backend.entity.conversation_entity.ChatMessage;
import in.kairox.backend.entity.conversation_entity.Conversation;

import java.util.ArrayList;
import java.util.List;

public class ConversationMapper {
    public List<ConversationResponseDTO> mapToConversationResponseList(List<Conversation> conversations){
        List<ConversationResponseDTO> responseDTOS = new ArrayList<>();
        for (Conversation conversation : conversations){
            responseDTOS.add(mapToConversationResponseDTO(conversation));
        }

        return responseDTOS;
    }

    public ConversationResponseDTO mapToConversationResponseDTO(Conversation conversation){
        ConversationResponseDTO conversationResponseDTO = new ConversationResponseDTO(
                    mapToChatMessageResponseDTO(conversation.getChatMessages())
        );

        return conversationResponseDTO;
    }

    public List<ChatMessageResponseDTO> mapToChatMessageResponseDTO(List<ChatMessage> chatMessage){
        List<ChatMessageResponseDTO> responseDTOS = new ArrayList<>();
        for (ChatMessage message : chatMessage){
            responseDTOS.add(new ChatMessageResponseDTO(
                    message.getContent())
            );
        }

        return responseDTOS;
    }
}
