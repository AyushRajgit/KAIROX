package in.kairox.backend.service;

import in.kairox.backend.dto.request.RegisterUser;
import in.kairox.backend.dto.response.AuthResponse;
import in.kairox.backend.entity.authentication_entity.UserAuth;
import in.kairox.backend.enums.UserRole;
import in.kairox.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthResponse registerNewUser(RegisterUser newUser) throws Exception {

        if (userRepository.existsByEmail(newUser.getEmail())) {
            throw new Exception("Email already exists");
        }

        UserAuth newUserAuth = new UserAuth();

        newUserAuth.setUsername(newUser.getName());
        newUserAuth.setEmail(newUser.getEmail());
        newUserAuth.setPassword(passwordEncoder.encode(newUser.getPassword()));
        newUserAuth.setRole(UserRole.CLIENT);

        UserAuth savedUser = userRepository.save(newUserAuth);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }
}
