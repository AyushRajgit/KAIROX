package in.kairox.backend.tools.compiler_tools;

import in.kairox.backend.dto.response.CodeExecutionResponse;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Component
public class CompilerTool {

    private RestClient compilerRestClient;

    @Value("${compiler.api.url}")
    private String COMPILER_API_URL;

    @Value("${compiler.api.key}")
    private String COMPILER_API_KEY;

    public CompilerTool(RestClient.Builder restClient) {
        this.compilerRestClient = restClient.build();
    }

    @Tool(description = """
        Compiles and executes source code using an online compiler API.
        Use this tool whenever you generate code for the user and need to
        verify compilation or execution, or when the user asks to execute
        or test their own code.
        """)
    public CodeExecutionResponse executeCode(@ToolParam(description = "Stores the source code which need to be executed") String sourceCode,
                                             @ToolParam(description = "Stores input against which code need to be executed") String input,
                                             @ToolParam(description = "Stores the language in which the code need to be executed") String language) {

        System.out.println("KAIROX : using the compiler tool");

        String compiler = getCompiler(language);

        CodeExecutionResponse codeExecutionResponse = compilerRestClient.post()
                .uri(COMPILER_API_URL)
                .header("Authorization", COMPILER_API_KEY)
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of(
                        "compiler",  compiler,
                        "code", sourceCode,
                        "input", input
                )).retrieve()
                .body(CodeExecutionResponse.class);

        return codeExecutionResponse;
    }

    public String getCompiler(String language) {
        return switch (language.toLowerCase()) {
            case "java" -> "openjdk-25";
            case "python" -> "python-3.14";
            case "cpp" -> "g++-15";
            case "c" -> "gcc-15";
            case "javascript" -> "nodejs-24";
            case "rust" -> "rust-1.93";
            case "go" -> "go-1.26";
            default -> throw new IllegalArgumentException("Unsupported language");
        };
    }
}
