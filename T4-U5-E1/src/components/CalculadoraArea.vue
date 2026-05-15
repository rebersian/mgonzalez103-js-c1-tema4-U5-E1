<template>
  <div class="container">
    <h2>Cálculo de áreas</h2>
    <hr />

    <p>Selección de figura:</p>

    <div class="botones">
      <button
        :class="{ active: figura === 'cuadrado' }"
        @click="figura = 'cuadrado'"
        data-test="bt-cuadrado"
      >
        Cuadrado
      </button>

      <button
        :class="{ active: figura === 'rectangulo' }"
        @click="figura = 'rectangulo'"
        data-test="bt-rectangulo"
      >
        Rectángulo
      </button>

      <button
        :class="{ active: figura === 'circulo' }"
        @click="figura = 'circulo'"
        data-test="bt-circulo"
      >
        Círculo
      </button>

      <button
        :class="{ active: figura === 'triangulo' }"
        @click="figura = 'triangulo'"
        data-test="bt-triangulo"
      >
        Triángulo
      </button>
    </div>

    <!-- CUADRADO -->
    <div v-if="figura === 'cuadrado'">
      <label>Lado:</label>
      <input type="number" v-model.number="lado" data-test="c-lado" />
    </div>

    <!-- RECTÁNGULO -->
    <div v-if="figura === 'rectangulo'">
      <label>Base:</label>
      <input type="number" v-model.number="base" data-test="r-base" />

      <label>Altura:</label>
      <input type="number" v-model.number="altura" data-test="r-altura" />
    </div>

    <!-- CÍRCULO -->
    <div v-if="figura === 'circulo'">
      <label>Radio:</label>
      <input type="number" v-model.number="radio" data-test="c-radio" />
    </div>

    <!-- TRIÁNGULO -->
    <div v-if="figura === 'triangulo'">
      <label>Base:</label>
      <input type="number" v-model.number="base" data-test="t-base" />

      <label>Altura:</label>
      <input type="number" v-model.number="altura" data-test="t-altura" />
    </div>

    <hr />

    <p>
      <strong data-test="p-area">Área: {{ area.toFixed(2) }}</strong>
    </p>
    <p data-test="p-formula">Fórmula: {{ formula }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';

const figura = ref('cuadrado');

const lado = ref(0);
const base = ref(0);
const altura = ref(0);
const radio = ref(0);

// Reinicia valores cuando cambia la figura
watch(figura, () => {
  lado.value = 0;
  base.value = 0;
  altura.value = 0;
  radio.value = 0;
});

// Calcula el área
const area = computed(() => {
  switch (figura.value) {
    case 'cuadrado':
      return lado.value * lado.value;

    case 'rectangulo':
      return base.value * altura.value;

    case 'circulo':
      return Math.PI * radio.value * radio.value;

    case 'triangulo':
      return (base.value * altura.value) / 2;

    default:
      return 0;
  }
});

// Fórmula mostrada
const formula = computed(() => {
  switch (figura.value) {
    case 'cuadrado':
      return 'A = lado²';

    case 'rectangulo':
      return 'A = base × altura';

    case 'circulo':
      return 'A = π × radio²';

    case 'triangulo':
      return 'A = (base × altura) / 2';

    default:
      return '';
  }
});
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: auto;
  font-family: Arial, sans-serif;
}

input {
  display: block;
  margin-bottom: 10px;
  padding: 5px;
  width: 100%;
  box-sizing: border-box;
}

.botones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 15px;
}

.botones button {
  padding: 10px;
  border: 1px solid #ccc;
  background: #f9f9f9;
  cursor: pointer;
  border-radius: 6px;
  transition: 0.2s;
}

.botones button:hover {
  background: #eaeaea;
}

.botones button.active {
  background: #4a90e2;
  color: white;
  border-color: #4a90e2;
}
</style>
