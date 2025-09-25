<template>
  <!-- Agrega el CDN de Font Awesome para mostrar los íconos -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"/>
  <div class="contact-container">
    <div class="bio-card animate-fade-in shadowed">
      <div class="bio-photo">
        <img src="../assets/yo.jpg" alt="Yo" />
      </div>
      <div class="bio-info">
        <h2 class="bio-name">Jessie Tacuri </h2>
        <h3 class="bio-title">Web Developer & Customer Service Specialist</h3>
        <p class="bio-desc">
          I am Jessie, a Full Stack developer passionate about creating innovative and scalable web solutions. I like to build my projects based on the roots and essence of companies to create unique websites that adapt to their requirements. In my free time, I enjoy spending time with my family and discovering new places.
          I am excited to share my projects with you and hope you enjoy exploring my work.
        </p>
        <div class="bio-social">
          <a href="https://github.com/Choriiii" target="_blank" class="social-link github" title="GitHub"><i class="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/jessie-tacuri-b72ab335b/?originalSubdomain=ca" target="_blank" class="social-link linkedin" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
        </div>
        <div class="bio-contact">
          <a href="mailto:jessie.2006.14@gmail.com" class="contact-email">
            <i class="fas fa-envelope"></i> jessie.2006.14@gmail.com
          </a>
        </div>
        <a href="/Resume-Proofeader[1].pdf" class="download-cv btn-red" download>
          <i class="fas fa-file-download"></i> Download Resume
        </a>
      </div>
    </div>

    <div class="experience-section animate-slide-up shadowed">
      <h2>Relevant Experience</h2>
      <div class="experience-list">
        <div class="experience-card">
          <h3>Customer Service Representative</h3>
          <p class="exp-meta">For: Taitico Restaurant | May 2024 - March 2025 | Cuenca, Ecuador</p>
          <p class="exp-desc">
            Led the development and implementation of an AI-powered customer relationship management system, enhancing sales performance and operational efficiency through intelligent automation and data-driven insights. Collaborated on a project to track customer complaints and requests to provide better service. Wrote different templates with creative answers to frequently asked questions, maintaining originality and personalized attention.
          </p>
        </div>
        <div class="experience-card">
          <h3>Waitress</h3>
          <p class="exp-meta">For: Mi Escondite | April 2022 - April 2024 | Cuenca, Ecuador</p>
          <p class="exp-desc">
            Waited customers at tables, recommending traditional dishes and offering friendly and efficient service. Applied suggested sales techniques to increase the average consumption per customer. Coordinated with the kitchen and bar to ensure prompt and accurate delivery of orders. Maintained cleanliness and order in the service area, complying with hygiene standards.
          </p>
        </div>
      </div>
    </div>

    <div class="skills-section shadowed">
      <h2>Skills</h2>
      <div class="skills-list">
        <span class="skill-badge">Fact-checking</span>
        <span class="skill-badge">Public Relations</span>
        <span class="skill-badge">Teamwork</span>
        <span class="skill-badge">Problem-solving</span>
        <span class="skill-badge">Leadership</span>
        <span class="skill-badge">Effective Communication</span>
        <span class="skill-badge">Work under pressure</span>
      </div>
    </div>

    <!-- Nueva sección de lenguajes y frameworks -->
    <div class="tech-section shadowed">
      <h2>Programming Languages & Frameworks</h2>
      <div class="tech-list">
        <span class="tech-badge">PHP</span>
        <span class="tech-badge">Python</span>
        <span class="tech-badge">HTML</span>
        <span class="tech-badge">CSS</span>
        <span class="tech-badge">JavaScript</span>
        <span class="tech-badge">Django</span>
        <span class="tech-badge">WordPress</span>
        <span class="tech-badge">Vue</span>
        <span class="tech-badge">Pinia</span>
        <span class="tech-badge">Vuex</span>
        <span class="tech-badge">React</span>
      </div>
    </div>

    <div class="projects-section animate-slide-up shadowed">
      <h2>Personal Projects</h2>
      <div class="projects-list">
        <div class="project-card">
          <h3>Retail Dashboard App</h3>
          <!-- Imagen del proyecto -->
          <img src="../assets/proyecto-nico.jpg" alt="Retail Dashboard App" class="project-img" />
          <p>
            Web application developed for my brother's personalized clothing business. I focused on building a solid database so he could manage all his sales efficiently, and also made sure the app is lightweight and can be easily opened on any device.<br>
            <strong>Date:</strong> June 13
          </p>
          <div class="exp-links">
            <a href="https://github.com/Choriiii/retail-dashboard-app" target="_blank">Source</a>
          </div>
        </div>
        <div class="project-card">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio to showcase web development skills and Ecuadorian culture.</p>
          <div class="exp-links">
            <a href="#" target="_blank">Demo</a>
            <a href="#" target="_blank">Source</a>
          </div>
        </div>
        <!-- Add more project cards as needed -->
      </div>
    </div>

    <div class="education-section animate-fade-in shadowed">
      <h2>Education</h2>
      <ul>
        <li>
          <strong>Bachelor's Degree</strong> - Private educational unit La Asunción (Cuenca, Ecuador)
        </li>
        <li>
          <strong>Web Developer Diploma (In progress)</strong> - Tamwood International College
        </li>
      </ul>
    </div>

    <div class="awards-section animate-slide-up shadowed">
      <h2>Languages</h2>
      <ul>
        <li><strong>Spanish:</strong> Native</li>
        <li><strong>English:</strong> Fluent</li>
        <li><strong>French:</strong> Basics</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
    name:'ContactPage',
}
</script>

<style scoped>
.contact-container {
  max-width: 900px;
  margin: 40px auto 60px auto;
  padding: 30px 20px;
  background: #F5DEB3;
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(166,61,64,0.10);
  border: 6px solid #A63D40;
  position: relative;
  font-family: 'Nunito', 'Satisfy', cursive, sans-serif;
  animation: borderPulse 2.5s infinite alternate;
}

.shadowed {
  box-shadow: 0 0 16px 0 rgba(166,61,64,0.18), 0 2px 8px 0 rgba(0,0,0,0.07);
}

@keyframes borderPulse {
  0% { border-color: #A63D40; }
  100% { border-color: rgba(250, 136, 7, 1); }
}

.bio-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(166,61,64,0.08);
  padding: 32px 24px;
  margin-bottom: 36px;
  border-left: 8px solid #A63D40;
  position: relative;
  overflow: hidden;
}
.bio-card:before {
  content: '';
  position: absolute;
  left: -60px;
  top: -60px;
  width: 120px;
  height: 120px;
  opacity: 0.10;
  z-index: 0;
  animation: patternMove 8s linear infinite;
}
@keyframes patternMove {
  0% { transform: translateY(0);}
  100% { transform: translateY(40px);}
}
.bio-photo {
  display: flex;
  justify-content: center;
  width: 100%;
}
.bio-photo img {
  width: 260px;
  height: 340px;
  border-radius: 18px;
  border: 5px solid #A63D40;
  object-fit: cover;
  box-shadow: 0 2px 12px rgba(166,61,64,0.15);
  background: white;
  animation: photoBounce 2s infinite alternate;
  display: block;
  margin: 0 auto;
}
@keyframes photoBounce {
  0% { transform: translateY(0);}
  100% { transform: translateY(-8px);}
}
.bio-info {
  flex: 1;
  z-index: 1;
  width: 100%;
  text-align: center;
}
.bio-name {
  font-family: 'Satisfy', cursive;
  font-size: 2.2rem;
  color: #A63D40;
  margin-bottom: 4px;
}
.bio-title {
  font-size: 1.2rem;
  color: rgba(250, 136, 7, 1);
  margin-bottom: 10px;
  font-weight: bold;
  letter-spacing: 1px;
}
.bio-desc {
  color: #A63D40;
  font-size: 1.1rem;
  margin-bottom: 16px;
}
.bio-social {
  display: flex;
  gap: 18px;
  margin-bottom: 10px;
}
.social-link {
  font-size: 1.5rem;
  color: #A63D40;
  transition: color 0.3s;
}
.social-link.github:hover { color: #333; }
.social-link.linkedin:hover { color: #0077b5; }
.social-link.twitter:hover { color: rgba(250, 136, 7, 1); }
.bio-contact {
  margin-bottom: 10px;
}
.contact-email {
  color: #A63D40;
  font-size: 1.05rem;
  text-decoration: none;
  font-weight: bold;
  transition: color 0.2s;
}
.contact-email:hover {
  color: rgba(250, 136, 7, 1);
  text-decoration: underline;
}
.download-cv,
.btn-red {
  display: inline-block;
  background: #A63D40;
  color: #fff;
  padding: 8px 22px;
  border-radius: 22px;
  font-weight: bold;
  text-decoration: none;
  font-size: 1rem;
  box-shadow: 0 2px 10px rgba(166,61,64,0.13);
  transition: background 0.3s, transform 0.2s;
  border: none;
}
.download-cv:hover,
.btn-red:hover {
  background: #7a2327;
  color: #fff;
  transform: translateY(-2px) scale(1.04);
}

.experience-section, .projects-section, .awards-section {
  margin: 36px 0 24px 0;
  background: white;
  border-radius: 14px;
  padding: 28px 20px;
  border-left: 6px solid #A63D40;
  box-shadow: 0 2px 10px rgba(250,136,7,0.07);
}
.experience-section h2, .projects-section h2, .skills-section h2, .education-section h2, .awards-section h2 {
  color: #A63D40;
  font-family: 'Satisfy', cursive;
  font-size: 1.7rem;
  margin-bottom: 18px;
}
.experience-list, .projects-list {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}
.experience-card, .project-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(250,136,7,0.08);
  padding: 18px 16px;
  min-width: 220px;
  flex: 1 1 260px;
  border-bottom: 4px solid rgba(250, 136, 7, 1);
  transition: transform 0.3s, box-shadow 0.3s;
  animation: cardPop 0.8s cubic-bezier(.68,-0.55,.27,1.55);
}

.project-card img{
  max-width: 300px;
}
@keyframes cardPop {
  0% { transform: scale(0.95) translateY(20px); opacity: 0;}
  100% { transform: scale(1) translateY(0); opacity: 1;}
}
.experience-card:hover, .project-card:hover {
  transform: translateY(-6px) scale(1.03);
  box-shadow: 0 6px 24px rgba(166,61,64,0.13);
}
.exp-meta {
  font-size: 0.95rem;
  color: #A63D40;
  margin-bottom: 6px;
}
.exp-desc {
  color: #A63D40;
  font-size: 1rem;
  margin-bottom: 10px;
}
.exp-links a {
  display: inline-block;
  background: #A63D40;
  color: #fff;
  border-radius: 18px;
  padding: 7px 18px;
  margin-right: 12px;
  text-decoration: none;
  font-size: 0.98rem;
  font-weight: bold;
  transition: background 0.2s, color 0.2s, transform 0.2s;
  border: none;
  box-shadow: 0 2px 8px rgba(166,61,64,0.09);
}
.exp-links a:hover {
  background: #7a2327;
  color: #fff;
  transform: translateY(-2px) scale(1.04);
}

.skills-section {
  margin: 36px 0 24px 0;
  background: white;
  border-radius: 14px;
  padding: 28px 20px;
  border-left: 6px solid rgba(250, 136, 7, 1);
  box-shadow: 0 2px 10px rgba(250,136,7,0.07);
}
.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.skill-badge {
  background: linear-gradient(90deg, #A63D40 60%, rgba(250, 136, 7, 1) 100%);
  color: #fff;
  padding: 8px 18px;
  border-radius: 18px;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 2px 8px rgba(166,61,64,0.09);
  transition: background 0.3s, transform 0.2s;
}
@keyframes badgePulse {
  0% { background: linear-gradient(90deg, #A63D40 60%, rgba(250, 136, 7, 1) 100%);}
  100% { background: linear-gradient(90deg, rgba(250, 136, 7, 1) 60%, #A63D40 100%);}
}

.tech-section {
  margin: 36px 0 24px 0;
  background: white;
  border-radius: 14px;
  padding: 28px 20px;
  border-left: 6px solid #FA8807;
  box-shadow: 0 2px 10px rgba(250,136,7,0.07);
}
.tech-section h2 {
  color: #A63D40;
  font-family: 'Satisfy', cursive;
  font-size: 1.7rem;
  margin-bottom: 18px;
}
.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.tech-badge {
  background: linear-gradient(90deg, #FA8807 60%, #A63D40 100%);
  color: #fff;
  padding: 8px 18px;
  border-radius: 18px;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 2px 8px rgba(250,136,7,0.09);
  transition: background 0.3s, transform 0.2s;
}
.tech-badge:hover {
  background: linear-gradient(90deg, #A63D40 60%, #FA8807 100%);
  transform: scale(1.05);
}

.education-section {
  margin: 36px 0 24px 0;
  background: white;
  border-radius: 14px;
  padding: 28px 20px;
  border-left: 6px solid #A63D40;
  box-shadow: 0 2px 10px rgba(166,61,64,0.07);
}
.education-section ul {
  padding-left: 18px;
}
.education-section li {
  color: #A63D40;
  font-size: 1.05rem;
  margin-bottom: 8px;
}

.awards-section ul {
  padding-left: 18px;
}
.awards-section li {
  color: #A63D40;
  font-size: 1.05rem;
  margin-bottom: 8px;
}

/* Animations */
.animate-fade-in {
  animation: fadeIn 1.2s cubic-bezier(.68,-0.55,.27,1.55);
}
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(30px);}
  100% { opacity: 1; transform: translateY(0);}
}
.animate-slide-up {
  animation: slideUp 1.2s cubic-bezier(.68,-0.55,.27,1.55);
}
@keyframes slideUp {
  0% { opacity: 0; transform: translateY(60px);}
  100% { opacity: 1; transform: translateY(0);}
}

/* Responsive */
@media (max-width: 900px) {
  .contact-container { padding: 18px 4px; }
  .bio-card { flex-direction: column; gap: 18px; text-align: center;}
  .bio-photo img { margin: 0 auto; }
}
@media (max-width: 600px) {
  .bio-card, .experience-section, .skills-section, .projects-section, .education-section, .awards-section {
    padding: 14px 6px;
  }
  .bio-name { font-size: 1.5rem;}
  .bio-title { font-size: 1rem;}
  .skills-list { gap: 8px;}
  .skill-badge { font-size: 0.9rem; padding: 6px 10px;}
  .bio-photo img { width: 100%; height: auto; max-width: 320px; }
  .project-img { max-width: 100%; height: auto; }
}
</style>