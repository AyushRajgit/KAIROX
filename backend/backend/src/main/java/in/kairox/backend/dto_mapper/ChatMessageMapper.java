package in.kairox.backend.dto_mapper;

import in.kairox.backend.dto.response.ChatMessageResponseDTO;
import in.kairox.backend.entity.conversation_entity.ChatMessage;
import in.kairox.backend.enums.Role;

import java.util.ArrayList;
import java.util.List;

public class ChatMessageMapper {

    public List<ChatMessageResponseDTO> mapToChatMessageResponseList(List<ChatMessage> chatMessages) {
        List<ChatMessageResponseDTO> chatMessageResponseDTOS = new ArrayList<>();
        for (ChatMessage chatMessage : chatMessages) {
            chatMessageResponseDTOS.add(mapToChatMessageResponseDTO(chatMessage));
        }

        return chatMessageResponseDTOS;
    }

    public ChatMessageResponseDTO mapToChatMessageResponseDTO(ChatMessage chatMessage) {
        ChatMessageResponseDTO chatMessageResponseDTO = new ChatMessageResponseDTO(chatMessage.getRole(), chatMessage.getContent());
        return chatMessageResponseDTO;
    }
}
