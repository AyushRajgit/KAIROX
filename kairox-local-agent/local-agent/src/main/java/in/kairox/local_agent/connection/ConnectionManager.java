package in.kairox.local_agent.connection;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;

@Slf4j
@Component
public class ConnectionManager {

    public volatile WebSocketSession session;

    public void setSession(WebSocketSession session) {
        this.session = session;
    }

    public boolean isConnected() {
        return session != null && session.isOpen();
    }

    public synchronized void sendMessage(String message) {
        if (!isConnected()) {
            log.warn("Cannot send message. Backend is disconnected.");
            return;
        }

        try {
            session.sendMessage(new TextMessage(message));
        } catch (IOException exception) {
            log.error("Failed to send websocket message", exception);
        }
    }

    public void clearSession(WebSocketSession closedSession) {
        if (session != null && session.getId().equals(closedSession.getId())) {
            session = null;
            log.warn("WebSocket session has been closed.");
        }
    }

    public void disconnect() {
        if (isConnected()) {
            try {
                session.close();
            } catch (IOException exception) {
                log.error("Failed to close websocket session", exception);
            }
        }

        session = null;
    }
}
