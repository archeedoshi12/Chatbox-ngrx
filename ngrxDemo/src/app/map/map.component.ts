import { Component, OnInit } from '@angular/core';
import * as mapboxgl from 'mapbox-gl';
import { MapService } from '../apis/map.service';
import { environment } from '../../environments/environment';
import * as MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css'],
})
export class MapComponent implements OnInit {
  map!: mapboxgl.Map;
  style = 'mapbox://styles/mapbox/streets-v12';
  marker1: mapboxgl.Marker;
  marker2: mapboxgl.Marker;
  marker3!: mapboxgl.Marker;
  distance: number;
  sourceLocation: any = '';
  destinationLocation: any = '';
  drivingTotalDistance: any = '';
  drivingTotalDuration: any = '';
  cyclingTotalDistance: any = '';
  cyclingTotalDuration: any = '';
  walkingTotalDistance: any = '';
  walkingTotalDuration: any = '';
  currentMarker: 'marker1' | 'marker2' = 'marker1';
  selectMode: 'driving' | 'cycling' | 'walking' = 'driving';
  toggle = true;
  origin: any;
  destination: any;
  tripInstructions: any = '';
  savedRouteData: any = null;
  hideBox = true;

  private sourceCoordinates: number[] | null = null;
  private destinationCoordinates: number[] | null = null;
  // private routeGeometry: LineString | null = null;

  constructor(private mapService: MapService) {
    this.marker1 = new mapboxgl.Marker({
      color: 'blue',
      draggable: true,
    }).on('dragend', (event) => this.onMarkerDragEnd(event));

    this.marker2 = new mapboxgl.Marker({
      color: 'blue',
      draggable: true,
    }).on('dragend', (event) => this.onMarkerDragEnd(event));

    this.distance = 0;
  }

  ngOnInit() {
    (mapboxgl as any).accessToken = environment.MAPBOX_API_KEY;

    this.map = new mapboxgl.Map({
      container: 'map',
      style: this.style,
      zoom: 7,
      center: [72.56917192974612, 23.033166571006802],
    });
    this.map.addControl(new mapboxgl.NavigationControl());

    const layerList: any = document.getElementById('menu');
    const buttons: any = layerList.getElementsByTagName('button');

    for (const button of buttons) {
      button.onclick = (event: any) => {
        console.log(event);
        const layerId = event.currentTarget.id;
        this.map.setStyle('mapbox://styles/mapbox/' + layerId);
        if (
          (this.sourceCoordinates && this.destinationCoordinates) ||
          (this.marker1.getLngLat() && this.marker2.getLngLat())
        ) {
          this.calculateRoute();
        }
      };
    }

    const sourceGeocoder = new MapboxGeocoder({
      accessToken: environment.MAPBOX_API_KEY,
      mapboxgl: mapboxgl,
    });
    const sourceContainer = document.getElementById('source-container');
    if (sourceContainer) {
      sourceContainer.appendChild(sourceGeocoder.onAdd(this.map));
      sourceGeocoder.on('result', (event: any) => {
        this.sourceCoordinates = event.result.center;
        console.log(this.sourceCoordinates);
      });
    }

    const destinationGeocoder = new MapboxGeocoder({
      accessToken: environment.MAPBOX_API_KEY,
      mapboxgl: mapboxgl,
    });
    const destinationContainer = document.getElementById(
      'destination-container'
    );
    if (destinationContainer) {
      destinationContainer.appendChild(destinationGeocoder.onAdd(this.map));
      destinationGeocoder.on('result', (event: any) => {
        this.destinationCoordinates = event.result.center;
        console.log(this.destinationCoordinates);
      });
    }

    this.map.on('click', (event) => {
      this.marker3.remove();
      const lngLat = event.lngLat;

      if (this.map.getLayer('route')) {
        this.map.removeLayer('route');
        this.map.removeSource('route');
      }

      if (this.sourceCoordinates && this.destinationCoordinates) {
        sourceGeocoder.clear();
        destinationGeocoder.clear();
        this.sourceCoordinates = null;
        this.destinationCoordinates = null;
      }

      if (this.currentMarker === 'marker1') {
        this.marker1.setLngLat(lngLat).addTo(this.map);
        this.sourceLocation = `${lngLat.lng},${lngLat.lat}`;
        this.currentMarker = 'marker2';
        this.marker2.remove();
      } else if (this.currentMarker === 'marker2') {
        this.marker2.setLngLat(lngLat).addTo(this.map);
        this.destinationLocation = `${lngLat.lng},${lngLat.lat}`;
        this.currentMarker = 'marker1';

        // If both markers are set, calculate the route
        if (this.marker1.getLngLat() && this.marker2.getLngLat()) {
          this.calculateRoute();
        }
      }
    });
    this.getUserLocation();
  }

  onMarkerDragEnd(event: any) {
    const marker = event.target;
    const lngLat = marker.getLngLat();

    if (marker === this.marker1) {
      this.sourceLocation = `${lngLat.lng},${lngLat.lat}`;
    } else if (marker === this.marker2) {
      this.destinationLocation = `${lngLat.lng},${lngLat.lat}`;
    }

    if (this.marker1.getLngLat() && this.marker2.getLngLat()) {
      this.calculateRoute();
    }
  }

  findRoute() {
    try {
      if (this.sourceCoordinates && this.destinationCoordinates) {
        if (this.map.getLayer('route')) {
          this.map.removeLayer('route');
          this.map.removeSource('route');
        }
        this.marker1.remove();
        this.marker2.remove();
        this.marker3.remove();
        this.calculateRoute();
      } else {
        alert('Please Enter Data');
      }
    } catch (error) {
      alert('Please Enter Valid Data');
    }
  }

  calculateRoute() {
    const lngLat1 = this.marker1.getLngLat();
    const lngLat2 = this.marker2.getLngLat();

    if (lngLat1 && lngLat2) {
      this.origin = [lngLat1.lng, lngLat1.lat];
      this.destination = [lngLat2.lng, lngLat2.lat];
    }
    if (this.sourceCoordinates && this.destinationCoordinates) {
      this.origin = this.sourceCoordinates;
      this.destination = this.destinationCoordinates;
      this.marker1.remove();
      this.marker2.remove();
    }

    this.mapService.mapCoordinates(this.origin, this.destination).subscribe({
      next: (response: any) => {
        console.log('API response:', response);

        if (
          response.drivingGeometry &&
          response.cyclingGeometry &&
          response.walkingGeometry
        ) {
          let routeGeometry: any;
          let steps: any;
          let timeDuration: any;
          switch (this.selectMode) {
            case 'driving':
              routeGeometry = {
                type: 'LineString',
                coordinates: response.drivingGeometry.coordinates,
              };
              steps = response.drivingLegs[0]?.steps;
              timeDuration = response.drivingDuration;
              break;

            case 'cycling':
              routeGeometry = {
                type: 'LineString',
                coordinates: response.cyclingGeometry.coordinates,
              };
              steps = response.cyclingLegs[0]?.steps;
              timeDuration = response.cyclingDuration;
              break;

            case 'walking':
              routeGeometry = {
                type: 'LineString',
                coordinates: response.walkingGeometry.coordinates,
              };
              steps = response.walkingLegs[0]?.steps;
              timeDuration = response.walkingDuration;
              break;

            default:
              console.error('Invalid mode:', this.selectMode);
              return;
          }

          this.drivingTotalDistance = response.drivingDistance;
          this.drivingTotalDuration = response.drivingDuration;
          this.cyclingTotalDistance = response.cyclingDistance;
          this.cyclingTotalDuration = response.cyclingDuration;
          this.walkingTotalDistance = response.walkingDistance;
          this.walkingTotalDuration = response.walkingDuration;

          if (this.map.getLayer('route')) {
            this.map.removeLayer('route');
            this.map.removeSource('route');
          }

          this.map.addLayer({
            id: 'route',
            type: 'line',
            source: {
              type: 'geojson',
              data: {
                type: 'Feature',
                properties: {},
                geometry: {
                  type: 'LineString',
                  coordinates: routeGeometry.coordinates,
                },
              },
            },
            layout: {
              'line-join': 'miter',
              'line-cap': 'square',
            },
            paint: {
              'line-color': 'medium blue',
              'line-width': 5,
            },
          });

          const instructions = document.getElementById('instructions')!;
          this.tripInstructions = '';
          for (const step of steps) {
            this.tripInstructions += `<li>${step.maneuver.instruction}</li>`;
          }
          if (this.tripInstructions) {
            this.hideBox = false;
            let content = `<ol>${this.tripInstructions}</ol>`;
            if (this.selectMode === 'driving') {
              content = `<p><strong>Trip duration: ${Math.floor(
                timeDuration / 60
              )} min 🚗</strong></p>${content}`;
            } else if (this.selectMode === 'cycling') {
              content = `<p><strong>Trip duration: ${Math.floor(
                timeDuration / 60
              )} min 🚴</strong></p>${content}`;
            } else if (this.selectMode === 'walking') {
              content = `<p><strong>Trip duration: ${Math.floor(
                timeDuration / 60
              )} min 🚶</strong></p>${content}`;
            }
            instructions.innerHTML = content;
          }
        } else {
          console.error('API response does not contain route geometry.');
        }
      },
      error: (error) => {
        alert('Route is not Found');
        console.error('Error calculating route:', error);
      },
    });
  }

  setMode(mode: 'driving' | 'cycling' | 'walking') {
    this.toggle = !this.toggle;
    this.selectMode = mode;
    this.calculateRoute();
  }

  getUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = [
            position.coords.longitude,
            position.coords.latitude,
          ];
          this.handleUserLocation(userLocation);
        },
        (error) => {
          console.error('Error getting user location:', error.message);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }

  handleUserLocation(location: number[]) {
    const lngLatLocation: mapboxgl.LngLatLike = [location[0], location[1]];

    console.log('User Location:', location);

    if (this.map) {
      this.map.flyTo({
        center: lngLatLocation,
        zoom: 12,
      });

      this.marker3 = new mapboxgl.Marker({
        color: 'red',
      })
        .setLngLat(lngLatLocation)
        .addTo(this.map);
    }
  }
}
