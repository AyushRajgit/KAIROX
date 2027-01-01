package in.kairox.local_agent.config;

import in.kairox.local_agent.connection.AgentWebSocketClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

import java.util.concurrent.CountDownLatch;

@EnableScheduling
@Configuration
public class WebSocketClientConfig {

    private final AgentWebSocketClient agentWebSocketClient;

    @Autowired
    public WebSocketClientConfig(AgentWebSocketClient agentWebSocketClient) {
        this.agentWebSocketClient = agentWebSocketClient;
    }

    @Bean
    public ApplicationRunner connectToBackend() {
        return args -> agentWebSocketClient.keepAlive();
    }
}
