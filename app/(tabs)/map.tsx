import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';
import { LocationFilter } from '../../components/Map/LocationFilter';
import { K_CULTURE_LOCATIONS } from '../../constants/MockData';

export default function MapScreen() {
    const [category, setCategory] = useState('all');

    const filteredLocations = category === 'all'
        ? K_CULTURE_LOCATIONS
        : K_CULTURE_LOCATIONS.filter(loc => loc.category === category);

    return (
        <View className="flex-1">
            <MapView
                style={StyleSheet.absoluteFill}
                initialRegion={{
                    latitude: 37.5665,
                    longitude: 126.9780,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                {filteredLocations.map(loc => (
                    <Marker
                        key={loc.id}
                        coordinate={loc.coordinate}
                        title={loc.title}
                        description={loc.description}
                        pinColor={loc.category === 'pharmacy' ? 'purple' : 'red'}
                    >
                        <Callout>
                            <View className="p-2 w-48">
                                <Text className="font-poppins-bold text-sm mb-1">{loc.title}</Text>
                                <Text className="font-ptsans text-xs text-gray-600 mb-1">{loc.description}</Text>
                                <Text className="font-ptsans text-xs text-primary font-bold">{loc.price}</Text>
                            </View>
                        </Callout>
                    </Marker>
                ))}
            </MapView>

            <LocationFilter selected={category} onSelect={setCategory} />
        </View>
    );
}
