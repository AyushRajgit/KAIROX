package in.kairox.local_agent.connection;

import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;

import java.net.URI;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.atomic.AtomicBoolean;

// This establishes the connection using Spring's StandardWebSocketClient

@Slf4j
@Component
public class AgentWebSocketClient {

    private final AgentWebSocketHandler agentWebSocketHandler;
    private final ConnectionManager connectionManager;

    @Value("${kairox.backend.websocket-url}")
    private String backendUrl;

    private final StandardWebSocketClient standardWebSocketClient = new StandardWebSocketClient();
    private final AtomicBoolean connecting = new AtomicBoolean(false);
    private final CountDownLatch shutdownLatch = new CountDownLatch(1);

    public AgentWebSocketClient(AgentWebSocketHandler agentWebSocketHandler, ConnectionManager connectionManager) {
        this.agentWebSocketHandler = agentWebSocketHandler;
        this.connectionManager = connectionManager;
    }

    @Scheduled(initialDelay = 0, fixedRate = 5000)
    public void connect() {
        if (connectionManager.isConnected()) {
            return;
        }

        if (!connecting.compareAndSet(false, true)) {
            return;
        }

        log.info("Connecting to KAIROX Backend....");

        standardWebSocketClient.execute(agentWebSocketHandler, backendUrl)
                .whenComplete((session, error) -> {
                    connecting.set(false);
                    if (error != null) {
                        log.warn("Connection failed. Retrying in 5 seconds.");
                        return;
                    }

                    connectionManager.setSession(session);
                    log.info("WebSocket connection established.");
                });
    }

    public void keepAlive() throws InterruptedException {
        shutdownLatch.await();
    }

    @PreDestroy
    public void preDestroy() {
        connectionManager.disconnect();
        shutdownLatch.countDown();
    }
}
