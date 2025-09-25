<template>
    <div class="projects-container">
        <div class="projects-header">
            <h1>My Projects</h1>
            <p>Explore my work and learn more about Ecuador!</p>
        </div>
        
        <div class="projects-grid">
            <div class="project-card featured">
                <h2>🗺️ Interactive Map of Ecuador</h2>
                <p>Explore the provinces of Ecuador, their typical dishes, colloquial phrases, and fun facts!</p>
                <ecuador-map />
            </div>
            
            
            <div class="project-card">
                <h3>🌟 More Projects</h3>
                <p>Soon more amazing projects related to Ecuadorian culture and web development!</p>
                <a href="https://github.com/Choriiii" target="_blank" class="project-status">In Development...</a>
            </div>
        </div>
    </div>
</template>

<script>
import EcuadorMap from '../components/EcuadorMap.vue'

export default {
    name:'MyProjects',
    components: {
        EcuadorMap
    },
    data(){
        return {
            
        }
    }
}
</script>

<style scoped>
.projects-container {
    min-height: 100vh;
    background: url(../assets/background.jpg);
    padding: 20px;
}

.projects-header {
    text-align: center;
    color: white;
    margin-bottom: 40px;
}

.projects-header h1 {
    font-size: 3rem;
    font-family: 'Satisfy', cursive;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.projects-header p {
    font-size: 1.2rem;
    opacity: 0.9;
}

.projects-grid {
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr;
    gap: 30px;
}

.project-card {
    background: white;
    border-radius: 15px;
    padding: 30px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: solid black 5px;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.project-card.featured {
    grid-column: 1;
}

.project-card h2 {
    color: #2c3e50;
    font-size: 2rem;
    margin-bottom: 15px;
    font-family: 'Satisfy', cursive;
}

.project-card h3 {
    color: #2c3e50;
    font-size: 1.5rem;
    margin-bottom: 15px;
    font-family: 'Satisfy', cursive;
}

.project-card p {
    color: #555;
    line-height: 1.6;
    margin-bottom: 20px;
}

.project-link {
    text-align: center;
}

.btn-primary {
    display: inline-block;
    background: linear-gradient(45deg, #3498db, #2980b9);
    color: white;
    text-decoration: none;
    padding: 12px 25px;
    border-radius: 25px;
    font-weight: bold;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(52, 152, 219, 0.4);
}

.project-status {
    background: linear-gradient(45deg, #f39c12, #e67e22);
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    display: inline-block;
    font-size: 0.9rem;
    font-weight: bold;
}

@media (min-width: 768px) {
    .projects-grid {
        grid-template-columns: 1fr 1fr;
    }
    
    .project-card.featured {
        grid-column: 1 / -1;
    }
}

@media (max-width: 768px) {
    .projects-header h1 {
        font-size: 2.5rem;
    }
    
    .project-card {
        padding: 20px;
    }
    
    .project-card h2 {
        font-size: 1.8rem;
    }
}
</style>