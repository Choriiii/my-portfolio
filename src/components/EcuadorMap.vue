<template>
  <div class="ecuador-map-container">
    <div class="map-wrapper">
      <div id="ecuadorMap" class="leaflet-map"></div>
      
      <!-- Info Panel -->
      <div v-if="currentProvince" class="info-panel" :class="{ visible: showPanel }">
        <button class="close-btn" @click="hideInfo">×</button>
        <h3>{{ currentProvince.name }}</h3>
        <div class="info-content">
          <div class="info-item">
            <h4>🍽️ Typical Dish:</h4>
            <p>{{ currentProvince.dish }}</p>
          </div>
          <div class="info-item">
            <h4>💬 Colloquial Phrase:</h4>
            <p>"{{ currentProvince.phrase }}"</p>
          </div>
          <div class="info-item">
            <h4>✨ Fun Fact:</h4>
            <p>{{ currentProvince.fact }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* global L */
export default {
  name: 'EcuadorMap',
  data() {
    return {
      map: null,
      currentProvince: null,
      showPanel: false,
      provinces: {
        pichincha: {
          name: 'Pichincha',
          coords: [-0.1807, -78.4678],
          dish: 'Locro de Papa - A creamy potato soup with cheese',
          phrase: '"¡Qué chévere!" - How cool!',
          fact: 'Quito was the first city declared a UNESCO World Heritage Site (1978)',
          color: '#e74c3c'
        },
        guayas: {
          name: 'Guayas',
          coords: [-2.1894, -79.8890],
          dish: 'Encebollado - Tuna soup with yuca and red onion',
          phrase: '"¡Así es la cosa!" - That\'s how it is!',
          fact: 'Guayaquil is known as the "Pearl of the Pacific" and has the country\'s largest port',
          color: '#3498db'
        },
        azuay: {
          name: 'Azuay',
          coords: [-2.9001, -79.0059],
          dish: 'Cuy Asado - Roasted guinea pig, a traditional delicacy',
          phrase: '"¡Ñaño/Ñaña!" - Brother/Sister (affectionate form)',
          fact: 'Cuenca has the best-preserved colonial architecture in Ecuador',
          color: '#9b59b6'
        },
        manabi: {
          name: 'Manabí',
          coords: [-1.0548, -80.7089],
          dish: 'Viche de Camarón - Shrimp soup with peanuts',
          phrase: '"¡Manabita sabroso!" - Tasty Manabita!',
          fact: 'It is the birthplace of the Panama hat, which is actually Ecuadorian!',
          color: '#f39c12'
        },
        eloro: {
          name: 'El Oro',
          coords: [-3.2581, -79.9553],
          dish: 'Tigrillo - Dish with green plantain, eggs, and cheese',
          phrase: '"¡Orense chimbo!" - Typical regional expression',
          fact: 'Main banana-producing province of Ecuador',
          color: '#e67e22'
        },
        esmeraldas: {
          name: 'Esmeraldas',
          coords: [0.9592, -79.6567],
          dish: 'Encocado - Seafood cooked in coconut milk',
          phrase: '"¡Qué plato tan sabroso!" - What a tasty dish!',
          fact: 'Has the largest Afro-descendant population in Ecuador',
          color: '#2ecc71'
        },
        imbabura: {
          name: 'Imbabura',
          coords: [0.3518, -78.1262],
          dish: 'Fritada - Fried pork with mote and llapingachos',
          phrase: '"¡Imbaburita bonita!" - Beautiful Imbaburita!',
          fact: 'Otavalo has the most famous indigenous market in South America',
          color: '#1abc9c'
        },
        tungurahua: {
          name: 'Tungurahua',
          coords: [-1.2490, -78.6067],
          dish: 'Llapingachos - Potato patties stuffed with cheese',
          phrase: '"¡Ambateño trabajador!" - Hardworking Ambateño!',
          fact: 'Ambato is known as the "City of Flowers and Fruits"',
          color: '#e91e63'
        },
        chimborazo: {
          name: 'Chimborazo',
          coords: [-1.6701, -78.6536],
          dish: 'Hornado - Roasted pork in a clay oven',
          phrase: '"¡Riobambeño de corazón!" - Riobambeño at heart!',
          fact: 'Chimborazo is the farthest point from the center of the Earth',
          color: '#34495e'
        },
        cotopaxi: {
          name: 'Cotopaxi',
          coords: [-0.9324, -78.6162],
          dish: 'Chugchucaras - Fried pork with cracklings, mote, and plantain',
          phrase: '"¡Latacungueño puro!" - Pure Latacungueño!',
          fact: 'Has the highest active volcano in the world (Cotopaxi - 5,897m)',
          color: '#95a5a6'
        },
        losrios: {
          name: 'Los Ríos',
          coords: [-1.8312, -79.4624],
          dish: 'Seco de Cabrito - Goat stew with cilantro',
          phrase: '"¡Montubio echado pa\' lante!" - Forward Montubio!',
          fact: 'It is the main rice-producing region of Ecuador',
          color: '#16a085'
        },
        canar: {
          name: 'Cañar',
          coords: [-2.5597, -78.9378],
          dish: 'Cascaritas - Crispy pork cracklings with mote',
          phrase: '"¡Cañari valiente!" - Brave Cañari!',
          fact: 'Has important Inca ruins in Ingapirca',
          color: '#8e44ad'
        },
        loja: {
          name: 'Loja',
          coords: [-4.0079, -79.2113],
          dish: 'Repe Blanco - Green banana soup',
          phrase: '"¡Lojano culto!" - Cultured Lojano!',
          fact: 'It is known as the "Musical Capital of Ecuador"',
          color: '#c0392b'
        },
        galapagos: {
          name: 'Galápagos',
          coords: [-0.7893, -91.0542],
          dish: 'Langosta - Fresh lobster from the islands',
          phrase: '"¡Galapagueño único!" - Unique Galapagueño!',
          fact: 'Inspired Darwin\'s theory of evolution and has 97% protected area',
          color: '#d35400'
        },
        pastaza: {
          name: 'Pastaza',
          coords: [-1.4964, -78.0030],
          dish: 'Maito - Fish wrapped in leaves and roasted',
          phrase: '"¡Selvático puro!" - Pure jungle dweller!',
          fact: 'It is the largest province in Ecuador by territory',
          color: '#27ae60'
        },
        moronasantiago: {
          name: 'Morona Santiago',
          coords: [-2.3084, -78.1198],
          dish: 'Ayampaco - Fish cooked in bijao leaf',
          phrase: '"¡Shuar guerrero!" - Shuar warrior!',
          fact: 'Home to the Shuar indigenous culture, famous for its ancestral traditions',
          color: '#2980b9'
        }
      }
    }
  },
  mounted() {
    this.initMap();
  },
  methods: {
    initMap() {
      // Initialize the map centered on Ecuador
      this.map = L.map('ecuadorMap').setView([-1.8312, -78.1834], 6);

      // Add map tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(this.map);

      // Add markers for each province
      Object.keys(this.provinces).forEach(key => {
        const province = this.provinces[key];
        
        // Create custom icon for each province
        const customIcon = L.divIcon({
          className: 'custom-marker',
          html: `<div class="marker-pin" style="background-color: ${province.color}">
                   <div class="marker-text">${province.name}</div>
                 </div>`,
          iconSize: [120, 40],
          iconAnchor: [60, 40]
        });

        // Create marker
        const marker = L.marker(province.coords, { icon: customIcon })
          .addTo(this.map);

        // Add hover events
        marker.on('mouseover', () => {
          this.showInfo(key, marker);
        });

        marker.on('mouseout', () => {
          // Do not hide automatically to allow interaction with the panel
        });

        marker.on('click', () => {
          this.showInfo(key, marker);
          // Center on the clicked marker
          this.map.setView(province.coords, 8);
        });
      });
    },
    
    showInfo(provinceKey, marker) {
      this.currentProvince = this.provinces[provinceKey];
      setTimeout(() => {
        this.showPanel = true;
      }, 100);

      // Animate the marker
      if (marker) {
        const element = marker.getElement();
        if (element) {
          element.classList.add('marker-active');
        }
      }
    },
    
    hideInfo() {
      this.showPanel = false;
      setTimeout(() => {
        this.currentProvince = null;
      }, 300);

      // Remove animation from all markers
      document.querySelectorAll('.marker-pin').forEach(el => {
        el.classList.remove('marker-active');
      });
    }
  }
}
</script>

<style scoped>
.ecuador-map-container {
  padding: 40px 20px;
  background: #A63D40;
  min-height: 100vh;
}

.ecuador-map-container h2 {
  text-align: center;
  color: white;
  font-size: 2.8rem;
  margin-bottom: 15px;
  font-family: 'Satisfy', cursive;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.map-description {
  text-align: center;
  color: white;
  font-size: 1.2rem;
  margin-bottom: 40px;
  opacity: 0.9;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.map-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
}

.leaflet-map {
  width: 800px;
  height: 600px;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
  border: 3px solid white;
}

.info-panel {
  background: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
  width: 380px;
  min-height: 350px;
  opacity: 0;
  transform: translateX(30px);
  transition: all 0.4s ease;
  position: relative;
}

.info-panel.visible {
  opacity: 1;
  transform: translateX(0);
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: #c0392b;
  transform: rotate(90deg);
}

.info-panel h3 {
  color: #2c3e50;
  font-size: 2rem;
  margin-bottom: 25px;
  text-align: center;
  border-bottom: 3px solid #3498db;
  padding-bottom: 15px;
  font-family: 'Satisfy', cursive;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-item {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 18px;
  border-radius: 12px;
  border-left: 5px solid #3498db;
  transition: all 0.3s ease;
}

.info-item:hover {
  transform: translateX(5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.info-item:nth-child(2) {
  border-left-color: #e74c3c;
}

.info-item:nth-child(3) {
  border-left-color: #f39c12;
}

.info-item h4 {
  color: #2c3e50;
  margin: 0 0 10px 0;
  font-size: 1.2rem;
  font-weight: bold;
}

.info-item p {
  color: #555;
  margin: 0;
  line-height: 1.6;
  font-style: italic;
  font-size: 1rem;
}

/* Estilos para os marcadores personalizados */
:deep(.custom-marker) {
  background: transparent !important;
  border: none !important;
}

:deep(.marker-pin) {
  background: #3498db;
  color: white;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  border: 2px solid white;
}

:deep(.marker-pin:hover),
:deep(.marker-pin.marker-active) {
  transform: scale(1.1) translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
  z-index: 1000;
}

:deep(.marker-text) {
  white-space: nowrap;
  font-size: 11px;
  font-weight: bold;
}

/* Animação de entrada para os marcadores */
:deep(.leaflet-marker-icon) {
  animation: markerBounce 0.6s ease-out;
}

@keyframes markerBounce {
  0% {
    transform: translateY(-20px) scale(0.8);
    opacity: 0;
  }
  50% {
    transform: translateY(5px) scale(1.1);
  }
  100% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

/* Responsividade */
@media (max-width: 1200px) {
  .map-wrapper {
    flex-direction: column;
    align-items: center;
  }
  
  .leaflet-map {
    width: 100%;
    max-width: 700px;
    height: 500px;
  }
  
  .info-panel {
    width: 100%;
    max-width: 700px;
    transform: translateY(20px);
  }
  
  .info-panel.visible {
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .ecuador-map-container {
    padding: 20px 15px;
  }
  
  .ecuador-map-container h2 {
    font-size: 2.2rem;
  }
  
  .map-description {
    font-size: 1rem;
    margin-bottom: 30px;
  }
  
  .leaflet-map {
    height: 400px;
  }
  
  .info-panel {
    padding: 20px;
    min-height: 300px;
  }
  
  .info-panel h3 {
    font-size: 1.6rem;
  }
  
  .info-item {
    padding: 15px;
  }
  
  :deep(.marker-text) {
    font-size: 10px;
  }
  
  :deep(.marker-pin) {
    padding: 6px 10px;
    font-size: 10px;
  }
}

@media (max-width: 480px) {
  .leaflet-map {
    height: 350px;
  }
  
  .ecuador-map-container h2 {
    font-size: 1.8rem;
  }
  
  .map-description {
    font-size: 0.9rem;
  }
}

/* Melhorar a aparência do controle de zoom do Leaflet */
:deep(.leaflet-control-zoom) {
  border: none !important;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
}

:deep(.leaflet-control-zoom a) {
  background: white !important;
  color: #2c3e50 !important;
  border: none !important;
  font-weight: bold !important;
  transition: all 0.3s ease !important;
}

:deep(.leaflet-control-zoom a:hover) {
  background: #3498db !important;
  color: white !important;
}
</style>
