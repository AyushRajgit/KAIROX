package in.kairox.local_agent.connection;

import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;

import java.net.URI;
import java.util.concurrent.ExecutionException;

// This establishes the connection using Spring's StandardWebSocketClient

@Slf4j
@Component
public class AgentWebSocketClient {

    private final AgentWebSocketHandler agentWebSocketHandler;
    private final ConnectionManager connectionManager;

    @Value("${kairox.backend.websocket-url}")
    private String backendUrl;

    private final StandardWebSocketClient standardWebSocketClient = new StandardWebSocketClient();

    public AgentWebSocketClient(AgentWebSocketHandler agentWebSocketHandler, ConnectionManager connectionManager) {
        this.agentWebSocketHandler = agentWebSocketHandler;
        this.connectionManager = connectionManager;
    }

    public void connect() {
        try {
            var session = standardWebSocketClient.execute(
                    agentWebSocketHandler,
                    backendUrl
            ).get();

            connectionManager.setSession(session);
            log.info("WebSocket connection established successfully.");

        } catch (InterruptedException exception) {

            Thread.currentThread().interrupt();

            log.error("WebSocket connection interrupted", exception);

        } catch (ExecutionException exception) {

            log.error("Unable to connect to KAIROX Backend", exception);
        }
    }

    @PreDestroy
    public void preDestroy() {
        connectionManager.disconnect();
    }
}
