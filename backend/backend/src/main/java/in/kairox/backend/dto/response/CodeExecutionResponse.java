package in.kairox.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CodeExecutionResponse {

    private String output;
    private String error;
    private String status;
    private Integer exit_code;
    private String signal;
    private Boolean truncated;
    private Double time;
    private Double total;
    private String memory;

}