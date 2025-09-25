<template>
  <div>
      <div id="game-container">
        <div v-if="gameOver" class="game-over">
        <h1>Game Over</h1>
        <h2>Your Score: {{ $store.state.score }}</h2>
        <h2>High Score: {{ highScore }}</h2>
        <button @click="startGame">Restart</button>
      </div>
      <div v-else>
        <div id="cuyes-div">
        <img v-if="visible.cuy1" @click="updateScore('cuy')" src="../assets/cuy1.png" alt="cuy-1" :style="{ left: positions.cuy1.x + 'px', top: positions.cuy1.y + 'px' }">
        <img v-if="visible.cuy2" @click="updateScore('cuy')" src="../assets/cuy2.png" alt="cuy-2" :style="{ left: positions.cuy2.x + 'px', top: positions.cuy2.y + 'px' }">
        </div>

        <img v-if="visible.rat" @click="updateScore('rat')" src="../assets/raton.png" alt="rat" :style="{ left: positions.rat.x + 'px', top: positions.rat.y + 'px' }">
        <button @click="startGame">Start</button>


        <div id="score">
          <h2>High Score: {{ highScore }}</h2>
          <h2>Score: {{ $store.state.score }}</h2>
          <h3>Lifes: {{ $store.state.lifes }}</h3>
          <h2>Timer:{{ $store.state.timer.timeLeft }}</h2>
        </div>
      </div>

      </div>
        
    
  </div>
</template>

<script>
export default {
  name: 'GameCompo',
  data() {
    return {
      visible: { cuy1: false, cuy2: false, rat: false }, 
      positions: {
        cuy1: { x: 0, y: 0 },
        cuy2: { x: 0, y: 0 },
        rat: { x: 0, y: 0 }
      },
      interval: null,
      gameOver: false,
      highScore: Number(localStorage.getItem('highScore')) || 0
    }
  },
  methods: {
    updateScore(entityType) {
      this.$store.commit("updateScore", entityType);
      // Check for game over
      if (this.$store.state.lifes <= 1) {
        this.endGame();
      }
      // Update high score if needed
      if (this.$store.state.score > this.highScore) {
        this.highScore = this.$store.state.score;
        localStorage.setItem('highScore', this.highScore);
      }
    },
    startTimer() {
      this.$store.dispatch("startTimer");
    },
   randomPosition() {
      const maxWidth = 400 - 100; // container width - image width
      const maxHeight = 300 - 100; // container height - image height
      return {
        x: Math.floor(Math.random() * maxWidth),
        y: Math.floor(Math.random() * maxHeight)
      };
    },
    randomAppear() {
      if (this.$store.state.timer.isRunning && !this.gameOver) {
        this.visible = { cuy1: false, cuy2: false, rat: false };
        const keys = ['cuy1', 'cuy2', 'rat'];
        const randomKey = keys[Math.floor(Math.random() * keys.length)];
        this.visible[randomKey] = true;
        this.positions[randomKey] = this.randomPosition();
      }
    },
    startGame() {
      this.gameOver = false;
      this.$store.state.lifes = 3;
      this.$store.state.score = 0;
      this.$store.state.timer.timeLeft = this.$store.state.timer.duration;
      this.$store.state.timer.isRunning = false;
      clearInterval(this.interval);
      this.interval = setInterval(() => {
        this.randomAppear()
      }, 1000)
      this.startTimer()
    },
    endGame() {
      this.gameOver = true;
      clearInterval(this.interval);
      this.$store.dispatch('stopTimer');
      this.visible = { cuy1: false, cuy2: false, rat: false };
    },
  },
  watch: {
    '$store.state.timer.timeLeft'(val) {
      if (val === 0 && !this.gameOver) {
        this.endGame();
      }
    }
  }
}
</script>

<style>
#game-container{
    background: url('../assets/game-background.gif');
    height: 400px;
    width: 400px;
    background-repeat: no-repeat;
    position: relative;
    top: 0px;
    border-radius: 15px;
}
.game-over {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255,255,255,0.95);
  padding: 40px 60px;
  border-radius: 20px;
  text-align: center;
  z-index: 10;
}
#cuyes-div{
    position: absolute;
}
#game-container img{
    max-width: 100px;
    position: absolute;
}
#score{
    position: absolute;
    bottom: 40px;
    left: 20px;
}
button{
    position: absolute;
    bottom: 60px;
}

</style>