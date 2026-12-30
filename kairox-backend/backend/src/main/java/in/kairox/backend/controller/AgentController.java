package in.kairox.backend.controller;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatMessageResponseDTO;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.dto.response.ConversationResponseDTO;
import in.kairox.backend.service.Agent_ChatMessageService;
import in.kairox.backend.service.Agent_ConversationService;
import in.kairox.backend.service.Agent_InteractionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/Kairox/chatAPI")
public class AgentController {

    private final Agent_InteractionService agentService;
    private final Agent_ConversationService agentConversationService;
    private final Agent_ChatMessageService agentChatMessageService;

    @Autowired
    public AgentController(Agent_InteractionService agentService, Agent_ConversationService agentConversationService, Agent_ChatMessageService agentChatMessageService) {
        this.agentService = agentService;
        this.agentConversationService = agentConversationService;
        this.agentChatMessageService = agentChatMessageService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> ChatRequest(@RequestBody ChatRequest chatRequest) {
        ChatResponse chatResponse = agentService.Interact_NVIDIA_LLM(chatRequest);
        return ResponseEntity.status(HttpStatus.OK).body(chatResponse);
    }

    @GetMapping("/Conversations/{email}")
    public ResponseEntity<List<ConversationResponseDTO>> fetchAllConversation(@PathVariable String email) {
        List<ConversationResponseDTO> conversationResponseDTO = agentConversationService.fetchAllConversation(email);
        return ResponseEntity.status(HttpStatus.OK).body(conversationResponseDTO);
    }

    @GetMapping("/Conversations/message/{id}")
    public ResponseEntity<List<ChatMessageResponseDTO>> fetchMessagesById(@PathVariable Long id) {
       List<ChatMessageResponseDTO> chatMessageResponseDTOs  = agentChatMessageService.fetchMessageByConversationId(id);
        return ResponseEntity.status(HttpStatus.OK).body(chatMessageResponseDTOs);
    }

}
