package in.kairox.backend.tools.calculation_tools;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
public class CalculatorTool {

    @Tool(description = "This method perform the given mathematical operations : ADDITION, SUBTRACTION, MULTIPLICATION, DIVISION, MODULUS ")
    public double calculate(@ToolParam(description = "First numerical operand") double value1,
                            @ToolParam(description = "Second numerical operand") double value2,
                            @ToolParam(description = "Mathematical operation : ADDITION, SUBTRACTION, MULTIPLICATION, DIVISION, MODULUS") String operation) {
        operation = operation.toUpperCase();
        System.out.println("KAIROX : using the calculator tool : " + operation);

        switch (operation) {
            case "ADD", "ADDITION", "+" -> {
                return value1 + value2;
            }
            case "SUBTRACT", "SUBTRACTION", "-" -> {
                return value1 - value2;
            }
            case "MULTIPLY", "MULTIPLICATION", "*" -> {
                return value1 * value2;
            }
            case "DIVIDE", "DIVISION", "/" -> {
                if (value2 == 0) throw new ArithmeticException("Division by zero not possible (Error : CalculatorTool)");
                return value1 / value2;
            }
            case "MOD", "MODULUS", "%" -> {
                if (value2 == 0) throw new ArithmeticException("Modulus by zero not possible (Error : CalculatorTool)");
                return value1 % value2;
            }
            default -> {
                throw new IllegalArgumentException("Invalid operation : " + operation + " (Error : CalculatorTool)");
            }
        }
    }
}
