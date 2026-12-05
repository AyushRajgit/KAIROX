package in.kairox.backend.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class LocationCoordinateDTO {
    @JsonProperty("results")
    private List<Location> locations;

    @Getter
    @Setter
    @AllArgsConstructor
    @NoArgsConstructor
    public class Location {
        private String name;
        private double latitude;
        private double longitude;
        private String country;
        @JsonProperty("admin1")
        private String region;
    }
}
