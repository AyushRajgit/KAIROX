package in.kairox.backend.service;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.entity.conversation_entity.ChatMessage;
import in.kairox.backend.entity.conversation_entity.Conversation;
import in.kairox.backend.enums.Role;
import in.kairox.backend.repository.ChatMessageRepository;
import in.kairox.backend.repository.ConversationRepository;
import in.kairox.backend.tools.calculation_tools.CalculatorTool;
import in.kairox.backend.tools.information_tools.WeatherTool;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.SystemMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@Service
public class Agent_InteractionService {

    private final CalculatorTool calculatorTool;
    private final WeatherTool weatherTool;
    private final ChatClient chatClient;
    private final ChatMessageRepository chatMessageRepository;
    private final ConversationRepository conversationRepository;

    private final List<Message> HISTORY;
    private final String SYSTEM_PROMPT =
            """
            You are an AI ChatBot, made to respond the user query.
            
            You are currently provided CalculatorTool, WeatherTool to perform the task.
            You must smartly select which tool to user whenever required.
            You can use multiple tools in order to resolve a query and respond.
            Do not invent the solution by your own.
            """;

    @Autowired
    public Agent_InteractionService(ChatClient.Builder chatClient, List<Message> HISTORY, CalculatorTool calculatorTool, WeatherTool weatherTool, ChatMessageRepository chatMessageRepository, ConversationRepository conversationRepository) {
        this.chatClient = chatClient.build();
        this.HISTORY = HISTORY;
        this.calculatorTool = calculatorTool;
        this.weatherTool = weatherTool;
        this.chatMessageRepository = chatMessageRepository;
        this.conversationRepository = conversationRepository;

        HISTORY.add(new SystemMessage(SYSTEM_PROMPT));
    }

    public ChatResponse Interact_NVIDIA_LLM(ChatRequest chatRequest) {
        Conversation conversation;
        String email = normalizeEmail(chatRequest.getEmail());

        if (chatRequest.getId() == null) {
            conversation = new Conversation();
            conversation.setEmail(email);
            conversation = conversationRepository.save(conversation);
        } else {
            conversation = conversationRepository.findByIdAndEmail(chatRequest.getId(), email)
                    .orElseThrow(() -> new RuntimeException("Conversation with id " + chatRequest.getId() + " not found."));
        }

        List<ChatMessage> messages = chatMessageRepository.findAllByIdOrderByCreatedAtAsc(chatRequest.getId());
        for (ChatMessage chatMessage : messages) {
            if (chatMessage.getRole() == Role.USER) {
                HISTORY.add(new UserMessage(chatMessage.getContent()));
            } else if (chatMessage.getRole() == Role.ASSISTANT) {
                HISTORY.add(new AssistantMessage(chatMessage.getContent()));
            }
        }

        HISTORY.add(new UserMessage(chatRequest.getMessage()));
        messages.add(new ChatMessage(conversation, chatRequest.getMessage(), Role.USER));

        ChatResponse llm_response = chatClient
                .prompt()
                .messages(HISTORY)
                .tools(calculatorTool, weatherTool)
                .call()
                .entity(ChatResponse.class);

        if (llm_response != null) {
            HISTORY.add(new AssistantMessage(llm_response.getLlm_response()));
            messages.add(new ChatMessage(conversation, llm_response.getLlm_response(), Role.ASSISTANT));
        }

        conversation.setUpdatedAt(LocalDateTime.now());
        conversation.setChatMessages(messages);
        llm_response.setId(conversation.getId());
        conversationRepository.save(conversation);

        return llm_response;
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
