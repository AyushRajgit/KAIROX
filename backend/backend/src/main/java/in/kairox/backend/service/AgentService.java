package in.kairox.backend.service;

import in.kairox.backend.dto.request.ChatRequest;
import in.kairox.backend.dto.response.ChatResponse;
import in.kairox.backend.tools.calculation_tools.CalculatorTool;
import in.kairox.backend.tools.information_tools.WeatherTool;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.SystemMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class AgentService {

    private final CalculatorTool calculatorTool;
    private final WeatherTool weatherTool;
    private final ChatClient chatClient;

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
    public AgentService(ChatClient.Builder chatClient, List<Message> HISTORY, CalculatorTool calculatorTool, WeatherTool weatherTool) {
        this.chatClient = chatClient.build();
        this.HISTORY = HISTORY;
        this.calculatorTool = calculatorTool;
        this.weatherTool = weatherTool;

        HISTORY.add(new SystemMessage(SYSTEM_PROMPT));
    }

    public ChatResponse Interact_NVIDIA_LLM(ChatRequest chatRequest) {
        HISTORY.add(new UserMessage(chatRequest.getMessage()));

        ChatResponse LLM_Response = chatClient
                .prompt()
                .messages(HISTORY)
                .tools(calculatorTool, weatherTool)
                .call()
                .entity(ChatResponse.class);

        HISTORY.add(new AssistantMessage(LLM_Response.getLLM_Response()));

        return LLM_Response;
    }
}
