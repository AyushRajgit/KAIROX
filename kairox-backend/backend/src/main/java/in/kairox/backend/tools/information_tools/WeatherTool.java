package in.kairox.backend.tools.information_tools;

import in.kairox.backend.dto.response.WeatherResponseDTO;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class WeatherTool {

    private RestClient weatherRestClient;

    @Value("${weather.api.key}")
    private String WEATHER_API_KEY;

    @Value(("${weather.api.url}"))
    private String WEATHER_FORECAST_URL;

    @Autowired
    public WeatherTool(RestClient.Builder restClient) {
        this.weatherRestClient = restClient.build();
    }

    @Tool(description = "This method helps to find the weather information for the given city.")
    public WeatherResponseDTO fetchWeatherInfo(@ToolParam(description = "City name whose weather information need to be found") String city) {
        System.out.println("KAIROX : using the weather tool");

        WeatherResponseDTO weatherResponseDTO = weatherRestClient.get()
                .uri(WEATHER_FORECAST_URL
                        + "?q=" + city
                        + "&appid=" + WEATHER_API_KEY
                        + "&units=metric"
                ).retrieve()
                .body(WeatherResponseDTO.class);

        return weatherResponseDTO;
    }

}
