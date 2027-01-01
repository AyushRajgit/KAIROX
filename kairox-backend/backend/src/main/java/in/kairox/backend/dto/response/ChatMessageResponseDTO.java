package in.kairox.backend.dto.response;

import in.kairox.backend.enums.ConversationRole;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageResponseDTO {
    private ConversationRole role;
    private String content;
}
