import { createStore } from "vuex";

export default createStore({
    state: {
        entities: [], 
        score: 0,
        lifes: 3,
        timer: {
            duration: 40,
            timeLeft: 40,
            isRunning: false
        },
        txt1: "Hi there let me introduce myself ",
        txt2:"My name is Jessie and I´m a full stack web developer",
        txt3:"This is my portfolio, here you will find my projects,",
        txt4:"my contact and of course some facts about my culture ♥",
        txt5:"But first I created a funny game for you!!",
        txt6:"try to catch the ginea pig ☻",
        txt7:"But be carefull with the rat",
        displayedText: '',
        idx: 0,
        speed: 90,
        isTyping: false,
        txt_idx: 0,
        typingInterval: null,
        currentTxt:'',
        mouthClose: true,
        mouthInterval: null,
        mouthSpeed: 300,
    },
    mutations: {
        addEntity(state, entity) {
            state.entities.push(entity)
        },
        removeEntity(state, id) {
            for (let i = 0; i < state.entities.length; i++) { 
                if (state.entities[i].id === id) { 
                    state.entities.splice(i, 1) 
                }
        }},
        updateScore(state, entityType) {
            if (entityType === "cuy") {
                state.score += 1
                localStorage.setItem('gameScore', state.score);
            }
            if (entityType === "rat") {
                state.lifes -= 1
                localStorage.setItem('gameScore', state.score);
            }
            },
        setTimer(state, time) {
            state.timer.timeLeft = time
        },
        startTimer(state) {
            state.timer.isRunning = true
        },
        stopTimer(state) {
            state.timer.isRunning = false
        },
        resetTimer(state) {
            state.timer.timeLeft = state.timer.duration
            state.timer.isRunning = false
        },
    },
    actions: {
        catchEntity({ commit }, entity) {
            commit("removeEntity", entity.id)
            commit("updateScore", entity.type)
        },
        startTimer({ commit, state }) {
            if (!state.timer.isRunning) {
                commit("startTimer")
                const interval = setInterval(() => {
                    if (state.timer.timeLeft > 0 && state.timer.isRunning) {
                        commit("setTimer", state.timer.timeLeft - 1)
                    } else {
                        clearInterval(interval)
                        commit("stopTimer")

                    }
                }, 1000)
            }
        },
        stopTimer({ commit }) {
            commit("stopTimer")
        },  
        resetTimer({ commit }) {
            commit("resetTimer")
        },
        // timer and cholita code
        startFirstTyping({ state, dispatch }) {
            state.txt_idx = 0;
            state.currentTxt = state.txt1;
            state.idx = 0;
            state.displayedText = '';
            dispatch("animateTyping");
        },
        startNextTyping({ state, dispatch }) {
            state.txt_idx++;
            if (state.txt_idx > 6) state.txt_idx = 0;
            switch (state.txt_idx) {
                case 0: state.currentTxt = state.txt1; break;
                case 1: state.currentTxt = state.txt2; break;
                case 2: state.currentTxt = state.txt3; break;
                case 3: state.currentTxt = state.txt4; break;
                case 4: state.currentTxt = state.txt5; break;
                case 5: state.currentTxt = state.txt6; break;
                case 6: state.currentTxt = state.txt7; break;
            }
            state.idx = 0;
            state.displayedText = '';
            dispatch("animateTyping");
        },
        animateTyping({ state }) {
            state.isTyping = true;
            if (state.typingInterval) clearInterval(state.typingInterval);
            if (state.mouthInterval) clearInterval(state.mouthInterval);

            state.typingInterval = setInterval(() => {
                if (state.idx < state.currentTxt.length) {
                    state.displayedText += state.currentTxt[state.idx];
                    state.idx++;
                } else {
                    clearInterval(state.typingInterval);
                    state.isTyping = false;
                    if (state.mouthInterval) clearInterval(state.mouthInterval);
                }
            }, state.speed);

            state.mouthInterval = setInterval(() => {
                state.mouthClose = !state.mouthClose;
            }, state.mouthSpeed);
        },
        beforeUnmount(state) {
                if (state.typingInterval) {
                    clearInterval(state.typingInterval);
                }
            }
    },
    getters: {
        totalCuyes: state => state.entities.filter(e => e.type === "cuy").length,
        score: state => state.score,
        alive: state => state.lifes > 0,
        timeLeft: state => state.timer.timeLeft,
        isTimerRunning: state => state.timer.isRunning,
        mouthClose: state => state.mouthClose

    }
})