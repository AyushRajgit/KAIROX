package in.kairox.backend.controller;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.dto.response.ConversationResponseDTO;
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

    @Autowired
    public AgentController(Agent_InteractionService agentService, Agent_ConversationService agentConversationService) {
        this.agentService = agentService;
        this.agentConversationService = agentConversationService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> ChatRequest(@RequestBody ChatRequest chatRequest) {
        ChatResponse chatResponse = agentService.Interact_NVIDIA_LLM(chatRequest);
        return ResponseEntity.status(HttpStatus.OK).body(chatResponse);
    }

    @GetMapping("/AllConversation")
    public ResponseEntity<List<ConversationResponseDTO>> fetchConversation(String email) {
        List<ConversationResponseDTO> conversationResponseDTO = agentConversationService.fetchAllConversation(email);
        return ResponseEntity.status(HttpStatus.OK).body(conversationResponseDTO);
    }

    @GetMapping("/ConversationById")
    public ResponseEntity<ConversationResponseDTO> fetchConversationById(Long id) {
        ConversationResponseDTO conversationResponseDTO = agentConversationService.fetchConversationById(id);
        return ResponseEntity.status(HttpStatus.OK).body(conversationResponseDTO);
    }

}
