package in.kairox.backend.service;

import in.kairox.backend.dto.request.RegisterUser;
import in.kairox.backend.dto.request.UserLogin;
import in.kairox.backend.dto.response.LoginResponse;
import in.kairox.backend.dto.response.RegistrationResponse;
import in.kairox.backend.entity.authentication_entity.UserAuth;
import in.kairox.backend.enums.UserRole;
import in.kairox.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Autowired
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public RegistrationResponse registerNewUser(RegisterUser newUser) throws Exception {

        if (userRepository.existsByEmail(newUser.getEmail())) {
            throw new Exception("Email already exists");
        }

        UserAuth newUserAuth = new UserAuth();

        newUserAuth.setUsername(newUser.getName());
        newUserAuth.setEmail(newUser.getEmail());
        newUserAuth.setPassword(passwordEncoder.encode(newUser.getPassword()));
        newUserAuth.setRole(UserRole.CLIENT);

        UserAuth savedUser = userRepository.save(newUserAuth);

        return new RegistrationResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }

    public LoginResponse loginUser(UserLogin userLogin) {
        UserAuth user = userRepository.findByEmail(userLogin.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found for given email while login"));

        if (!passwordEncoder.matches(userLogin.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(userLogin.getEmail());
        RegistrationResponse userDetails = new RegistrationResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole()
        );

        return new LoginResponse(
                token,
                "Bearer",
                jwtService.expiration,
                userDetails
        );
    }
}
