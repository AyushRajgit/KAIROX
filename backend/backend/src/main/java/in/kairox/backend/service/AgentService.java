package in.kairox.backend.service;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import org.springframework.ai.chat.client.ChatClient;

public class AgentService {

    private final ChatClient chatClient;

    public AgentService(ChatClient.Builder chatClient) {
        this.chatClient = chatClient.build();
    }

    public ChatResponse Interact_NVIDIA_LLM(ChatRequest chatRequest) {
        ChatResponse LLM_Response = chatClient
                .prompt()
                .user(chatRequest.getMessage())
                .call()
                .entity(ChatResponse.class);

        return LLM_Response;
    }
}
