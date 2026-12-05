package in.kairox.backend.tools.information_tools;

import in.kairox.backend.dto.response.LocationCoordinateDTO;
import in.kairox.backend.dto.response.WeatherResponseDTO;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class WeatherTool {

    private RestClient restClient;

    @Value("${weather.geocoding-url}")
    private String fetchCoordinateUrl;

    @Value(("${weather.forecast-url}"))
    private String fetchWeatherUrl;

    public WeatherTool() {}

    public WeatherTool(RestClient.Builder restClient) {
        this.restClient = restClient.build();
    }

    @Tool(description = "This method helps to find the weather information for the given city.")
    public WeatherResponseDTO fetchWeatherInfo(@ToolParam(description = "City name whose weather information need to be found") String city) {
        System.out.println("WeatherTool is used : fetchWeatherInfo");
        LocationCoordinateDTO location = fetchLocationCoordinate(city);

        double latitude = location.getLocations().getFirst().getLatitude();
        double longitude = location.getLocations().getFirst().getLongitude();

        WeatherResponseDTO weatherResponseDTO = restClient.get()
                .uri(fetchWeatherUrl
                    + "?latitude=" + latitude
                    + "&longitude=" + longitude
                    + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m")
                .retrieve().body(WeatherResponseDTO.class);

        return weatherResponseDTO;
    }

    @Tool(description = "This method helps to find the given location's coordinate.")
    public LocationCoordinateDTO fetchLocationCoordinate(@ToolParam(description = "City name whose location's coordinate need to be found") String city) {
        System.out.println("WeatherTool is used : fetchLocationInfo");
        LocationCoordinateDTO locationCoordinateDTO = restClient.get()
                .uri(fetchCoordinateUrl + "?name=" + city + "&count=1&language=en&format=json")
                .retrieve()
                .body(LocationCoordinateDTO.class);

        return locationCoordinateDTO;
    }
}
