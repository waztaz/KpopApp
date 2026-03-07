import { getLocations } from '@/lib/data';
import { Location, LocationCategory } from '@/lib/types';
import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapViewNative, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LocationFilter } from './LocationFilter';
import { LocationInfoSheet } from './LocationInfoSheet';

const allCategories: LocationCategory[] = [
    'K-pop Holy Sites',
    'Tourist Place',
    'Dermatology',
    'Pharmacy',
    'Olive Young',
    'K-pop Goods',
    'Photo Booth',
    'Restaurant',
    'Cafe',
    'Hair Salon',
    'Dance Studio',
    'General Clinic',
];

const INITIAL_REGION = {
    latitude: 37.5665,
    longitude: 126.978,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
};

export default function MapView() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [filteredLocations, setFilteredLocations] = useState<Location[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<LocationCategory[]>(allCategories);
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

    useEffect(() => {
        const fetchLocations = async () => {
            const data = await getLocations();
            setLocations(data);
        };
        fetchLocations();
    }, []);

    useEffect(() => {
        setFilteredLocations(
            locations.filter((loc) => selectedCategories.includes(loc.category))
        );
    }, [locations, selectedCategories]);

    const handleCategoryChange = useCallback(
        (category: LocationCategory) => {
            setSelectedCategories((prev) =>
                prev.includes(category)
                    ? prev.filter((c) => c !== category)
                    : [...prev, category]
            );
        },
        []
    );

    return (
        <View className="flex-1 bg-background relative">
            <LocationFilter
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
            />

            <MapViewNative
                style={StyleSheet.absoluteFill}
                provider={PROVIDER_DEFAULT}
                initialRegion={INITIAL_REGION}
                showsUserLocation
                showsMyLocationButton
            >
                {filteredLocations.map((location) => (
                    <Marker
                        key={location.id}
                        coordinate={{
                            latitude: location.coordinates.lat,
                            longitude: location.coordinates.lng,
                        }}
                        title={location.name}
                        onPress={() => setSelectedLocation(location)}
                    >
                        <View className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-sm" />
                    </Marker>
                ))}
            </MapViewNative>

            {selectedLocation && (
                <LocationInfoSheet
                    location={selectedLocation}
                    onClose={() => setSelectedLocation(null)}
                />
            )}
        </View>
    );
}
