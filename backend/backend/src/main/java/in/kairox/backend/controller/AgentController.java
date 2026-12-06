package in.kairox.backend.controller;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.service.Agent_InteractionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/Kairox/chatAPI")
public class AgentController {

    private final Agent_InteractionService agentService;

    @Autowired
    public AgentController(Agent_InteractionService agentService) {
        this.agentService = agentService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> ChatRequest(@RequestBody ChatRequest chatRequest) {
        ChatResponse chatResponse = agentService.Interact_NVIDIA_LLM(chatRequest);
        return ResponseEntity.status(HttpStatus.OK).body(chatResponse);
    }

    @GetMapping("/fetchConversation")
    public ResponseEntity<ConversationResponseDTO> fetchConversation() {

    }
}
