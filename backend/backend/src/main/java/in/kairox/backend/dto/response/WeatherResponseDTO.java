package in.kairox.backend.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeatherResponseDTO {
    @JsonProperty("name")
    private String cityName;

    @JsonProperty("main")
    private Weather_MainDTO mainWeather;

    @JsonProperty("weather")
    List<WeatherInfoDTO> weather;

    @JsonProperty("wind")
    private Weather_WindInfoDTO wind;

    @JsonProperty("sys")
    private Weather_CountryInfo countryInfo;
}
