
<template>
    <div>
        <main>
            <section id="character">
                <div id="text" :class="{ 'centered': $store.state.txt_idx !== 6 || $store.state.isTyping, 'compact': $store.state.txt_idx === 6 && !$store.state.isTyping }">
                    <img src="../assets/vineta.png" alt="vineta">
                    <div class="typing-text">
                        {{ $store.state.displayedText }}<span class="cursor" v-if="$store.state.isTyping"></span>
                    </div>
                </div>
                <div id="container-cholita" :class="{ 'centered': $store.state.txt_idx !== 6 || $store.state.isTyping, 'compact': $store.state.txt_idx === 6 && !$store.state.isTyping }">
                    <img v-if="!$store.state.mouthClose" class="cholita" src="../assets/cholita_b_abierta.png" alt="cholita_b_abierta">
                    <img v-else class="cholita" src="../assets/cholita_b_cerrada.png" alt="cholita_b_cerrada">
                </div>
            </section>
            <section v-if="$store.state.txt_idx === 6 && !$store.state.isTyping" class="game-section fade-in">
                <game-compo/>
            </section>
        </main>
        <div class="controls">
            <button @click="nextText" :disabled="$store.state.isTyping">Next</button>
        </div>
    </div>
</template>

<script>
import GameCompo from '../components/GameCompo.vue';
export default {
  components: { GameCompo },
    name: 'HomePage',
    methods:{
        startTyping() {
      this.$store.dispatch("startTyping");
        },
        nextText() {
            if (!this.$store.state.isTyping) {
                this.$store.dispatch('startNextTyping')
  }
}
    },
    mounted() {
      this.$store.dispatch('startFirstTyping');
    }
}
</script>

<style>
* {
    margin: 0;
}

body {
    background: url('../assets/background.jpg');
    text-align: center;

}
main{
    display: flex;
    flex-direction: row;
}
#character{
    position: relative;
    min-width: 35%;
}
#container-cholita{
    position: absolute;
    top: 80px;
    right: 180px;
    transition: all 0.8s ease-in-out;
}

#container-cholita.centered {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    right: auto;
    z-index: 10;
}

#container-cholita.compact {
    position: absolute;
    top: 80px;
    right: 180px;
    transform: none;
}

.cholita {
    margin: auto;
    width: 280px;
    transition: width 0.8s ease-in-out;
}

#container-cholita.centered .cholita {
    width: 400px;
}

#container-cholita.compact .cholita {
    width: 280px;
}

.game-section {
    position: fixed;
    top: 50%;
    right: 5%;
    transform: translateY(-50%);
    z-index: 5;
    width: 60%;
    max-width: 1000px;
}

.fade-in {
    animation: fadeIn 1.5s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-50%) translateX(30px);
    }
    to {
        opacity: 1;
        transform: translateY(-50%) translateX(0);
    }
}

#text{
    position: absolute;
    right: 20px;
    transition: all 0.8s ease-in-out;
}

#text.centered {
    position: fixed;
    top: 45%;
    left: 65%;
    transform: translate(-50%, -50%);
    right: auto;
    z-index: 11;
}

#text.compact {
    position: absolute;
    right: 20px;
    top: 0;
    transform: none;
}

#text img{
    width: 230px;
    transition: width 0.8s ease-in-out;
}

#text.centered img {
    width: 320px;
}

#text.compact img {
    width: 230px;
}        .typing-text {
            line-height: 1.4;
            font-size: 20px;
            max-width: 190px;
            padding: 20px 40px;
            position: absolute;
            top: 15px;
            transition: all 0.8s ease-in-out;
        }

        #text.centered .typing-text {
            font-size: 28px;
            max-width: 260px;
            padding: 28px 55px;
            top: 20px;
        }

        #text.compact .typing-text {
            font-size: 20px;
            max-width: 190px;
            padding: 20px 40px;
            top: 15px;
        }
        .cursor {
            display: inline-block;
            background-color: black;
            width: 8px;
            height: 1em;
            animation: blink 1s infinite;
            vertical-align: middle;
            margin-left: 2px;
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        .controls {
            display: flex;
            gap: 15px;
            justify-content: center;
        }
        button {
            background-color: #3498db;
            color: white;
            border: none;
            padding: 12px 25px;
            cursor: pointer;
            font-family: 'Courier New', monospace;
            font-size: 16px;
            border-radius: 5px;
            transition: all 0.3s;
        }
        button:hover {
            background-color: #2980b9;
            transform: translateY(-2px);
        }
</style>