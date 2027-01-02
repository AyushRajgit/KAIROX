package in.kairox.backend.entity.localAgent_entity;

import in.kairox.backend.entity.authentication_entity.UserAuth;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(name = "pared_agents")
public class PairedAgent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAuth user;

    @Column(nullable = false)
    private String deviceName;

    @Column(nullable = false, unique = true, length = 64)
    private String deviceTokenHash;

    @Column(nullable = false)
    private boolean active = true;

    private LocalDateTime pairedAt;

    private LocalDateTime lastConnectedAt;
}
