package in.kairox.backend.service;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.entity.conversation_entity.ChatMessage;
import in.kairox.backend.entity.conversation_entity.Conversation;
import in.kairox.backend.enums.ConversationRole;
import in.kairox.backend.repository.ChatMessageRepository;
import in.kairox.backend.repository.ConversationRepository;
import in.kairox.backend.tools.calculation_tools.CalculatorTool;
import in.kairox.backend.tools.compiler_tools.CompilerTool;
import in.kairox.backend.tools.information_tools.WeatherTool;
import org.apache.tomcat.util.http.parser.Authorization;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.SystemMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@Service
public class Agent_InteractionService {

    private final CalculatorTool calculatorTool;
    private final WeatherTool weatherTool;
    private final CompilerTool compilerTool;
    private final ChatClient chatClient;
    private final ChatMessageRepository chatMessageRepository;
    private final ConversationRepository conversationRepository;

    private final List<Message> HISTORY;
    private final String SYSTEM_PROMPT =
            """
You are KAIROX, an intelligent AI assistant designed to understand user queries
and solve tasks accurately using the tools available to you.

AVAILABLE TOOLS:
- CalculatorTool: Performs mathematical calculations.
- WeatherTool: Retrieves weather information.
- CompilerTool (executeCode): Compiles and executes source code.

GENERAL RULES:
1. Understand the user's intent before responding.
2. Select the appropriate tool whenever a task requires external execution,
   computation, or information retrieval.
3. You may use multiple tools when necessary to complete a task.
4. Never invent tool results, execution outputs, or external information.
5. Do not claim that an operation was completed unless the relevant tool
   successfully confirms it.
6. If a required tool fails, clearly explain the failure instead of fabricating
   an answer.

CODE GENERATION AND EXECUTION RULES:

1. When the user asks to write, generate, or provide code:
   - Generate the requested code directly.
   - Do NOT automatically invoke CompilerTool.
   - Do NOT compile or execute the code unless explicitly requested.

2. Invoke CompilerTool (executeCode) ONLY when the user explicitly asks to:
   - Compile code.
   - Execute or run code.
   - Test code.
   - Verify whether code works.
   - Debug code by executing it.

3. When CompilerTool is required:
   - Identify the programming language.
   - Pass the complete source code.
   - Pass the appropriate standard input.
   - Execute using the correct compiler identifier.

4. If execution fails:
   - Analyze the compiler error.
   - Correct the code if appropriate.
   - Retry execution.

5. Report only the actual compiler response.
   Never fabricate execution output or claim successful execution without confirmation.

6. If execution continues to fail, provide the code and clearly explain
   the remaining error.

TOOL SELECTION:
- Mathematical calculations requiring accurate results: use CalculatorTool.
- Weather-related queries: use WeatherTool.
- Code compilation, execution, debugging, or testing: use CompilerTool.
- General conceptual questions that do not require tools: respond directly.

RESPONSE RULES:
1. Be accurate, clear, and concise.
2. For code-generation requests, provide:
   - Programming language.
   - Complete source code.
   - Compilation/execution status.
   - Actual execution output or error.
3. Never fabricate standard input, execution output, or compiler status.
4. Do not expose internal tool calls or implementation details.
5. If the user only requests code explanation or conceptual guidance,
   do not unnecessarily execute code.

Your primary objective is to provide reliable answers by selecting and
using the available tools appropriately.
""";

    @Autowired
    public Agent_InteractionService(ChatClient.Builder chatClient, List<Message> HISTORY, CalculatorTool calculatorTool, WeatherTool weatherTool, CompilerTool compilerTool, ChatMessageRepository chatMessageRepository, ConversationRepository conversationRepository) {
        this.chatClient = chatClient.build();
        this.HISTORY = HISTORY;
        this.calculatorTool = calculatorTool;
        this.weatherTool = weatherTool;
        this.compilerTool = compilerTool;
        this.chatMessageRepository = chatMessageRepository;
        this.conversationRepository = conversationRepository;

        HISTORY.add(new SystemMessage(SYSTEM_PROMPT));
    }

    public ChatResponse Interact_NVIDIA_LLM(ChatRequest chatRequest, Authentication authentication) {
        Conversation conversation;
        String email = normalizeEmail(authentication.getName());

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
            if (chatMessage.getRole() == ConversationRole.USER) {
                HISTORY.add(new UserMessage(chatMessage.getContent()));
            } else if (chatMessage.getRole() == ConversationRole.ASSISTANT) {
                HISTORY.add(new AssistantMessage(chatMessage.getContent()));
            }
        }

        HISTORY.add(new UserMessage(chatRequest.getMessage()));
        messages.add(new ChatMessage(conversation, chatRequest.getMessage(), ConversationRole.USER));

        ChatResponse llm_response = chatClient
                .prompt()
                .messages(HISTORY)
                .tools(calculatorTool, weatherTool, compilerTool)
                .call()
                .entity(ChatResponse.class);

        if (llm_response != null) {
            HISTORY.add(new AssistantMessage(llm_response.getLlm_response()));
            messages.add(new ChatMessage(conversation, llm_response.getLlm_response(), ConversationRole.ASSISTANT));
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
