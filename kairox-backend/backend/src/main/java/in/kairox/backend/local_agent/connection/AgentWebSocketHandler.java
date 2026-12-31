package in.kairox.backend.local_agent.connection;

// Handles incoming websocket connection and messages from local-agent

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

@Slf4j
@Component
public class AgentWebSocketHandler extends TextWebSocketHandler {

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        log.info("Local Agent connected. Session ID: {}", session.getId());

        session.sendMessage(new TextMessage("Connected to KAIROX Backend successfully!"));
    }

    @Override
    public void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        log.info("Message from Local Agent: {}", message.getPayload());

        session.sendMessage(new TextMessage("Backend received: " + message.getPayload()));
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        log.info("Local Agent disconnected. Session ID: {}", session.getId());
    }
}
