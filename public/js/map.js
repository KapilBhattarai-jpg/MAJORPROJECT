
    mapboxgl.accessToken = mapToken;

    
   const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: listing.geometry.coordinates, //listing.geometry.coordinates
    zoom: 9,
});



const marker1 = new mapboxgl.Marker({color: "red"})   
.setLnglat(listing.geometry.coordinates) //listing.geometry.coordinates
.setPopup(new mapboxgl.Popup ({offset: popupOffsets, className: "my-class"}))
.setHTML(
    `<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`
)

.addTo(map);
