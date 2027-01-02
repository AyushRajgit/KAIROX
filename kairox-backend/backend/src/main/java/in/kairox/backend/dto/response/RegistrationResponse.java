package in.kairox.backend.dto.response;

import in.kairox.backend.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class RegistrationResponse {

    private Long id;
    private String name;
    private String email;
    private UserRole role;
}
