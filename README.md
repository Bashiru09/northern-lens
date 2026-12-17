# Northern Lens — frontend MVP

A responsive blue-and-white React + Vite prototype for a location-based community documentation platform.

## Stack
- React + Vite (JavaScript)
- Tailwind CSS
- Lucide React
- React Router
- MapLibre GL JS with OpenStreetMap raster tiles

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## MVP status
- [x] Responsive application shell and navigation
- [x] Explore map centered on Northern Ghana
- [x] Sample location markers and map popups
- [x] Video discovery feed and category filters
- [x] Video detail modal
- [x] Record screen with browser camera permission flow
- [x] GPS location request and accuracy display
- [x] Local preview workflow (does not upload)
- [ ] Authentication and persistent user profiles
- [ ] Backend, database and real video storage
- [ ] Server-side location/session verification

## Important notes
The map uses public OpenStreetMap raster tiles. Follow the tile provider's usage policy before production use; for a public launch, choose a suitable hosted tile provider or operate your own service.

The recording screen uses `getUserMedia` and `MediaRecorder` where supported. Camera and geolocation permissions generally require `localhost` or HTTPS. Recordings are held locally in browser memory and are not uploaded.

All sample video cards and map markers are illustrative demo content. They are not verified reports.
