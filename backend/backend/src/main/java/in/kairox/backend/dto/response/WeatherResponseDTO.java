package in.kairox.backend.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeatherResponseDTO {
    @JsonProperty("current")
    private CurrentWeather currentWeather;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public class CurrentWeather {
        @JsonProperty("temperature_2m")
        private double temperature;
        @JsonProperty("relative_humidity_2m")
        private double humidity;
        @JsonProperty("apparent_temperature")
        private double feelsLike;
        @JsonProperty("is_day")
        private int isDay;
        private double precipitation;
        @JsonProperty("weather_code")
        private int weatherCode;
        @JsonProperty("wind_speed_10m")
        private  double windSpeed;
    }
}
