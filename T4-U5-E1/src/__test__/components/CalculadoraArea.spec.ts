import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CalculadoraArea from '@/components/CalculadoraArea.vue';

describe('CounterFactorial.vue', () => {
  // ---------------- Cuadrado ---------------- //
  it('debe mostrar un input cuando se selecciona Cuadrado', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-cuadrado"]');

    await boton?.trigger('click');

    const input = wrapper.find('[data-test="c-lado"]');
    expect(input.exists()).toBe(true);
  });
  it('debe calcular correctamente el área del Cuadrado', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-cuadrado"]');

    await boton?.trigger('click');
    const input = wrapper.find('[data-test="c-lado"]');
    await input.setValue(5);

    const area = wrapper.get('[data-test="p-area"]');
    expect(area.text()).toContain('25');
  });
  it('debe mostrar la fórmula correcta del Cuadrado', async () => {
    const wrapper = mount(CalculadoraArea);
    const botones = wrapper.findAll('button');

    const boton = botones.find((b) => b.text() === 'Cuadrado');
    await boton?.trigger('click');

    const formula = wrapper.get('[data-test="p-formula"]');
    expect(formula.text()).toContain('A = lado²');
  });
  // ---------------- Rectángulo ---------------- //
  it('debe mostrar dos inputs cuando se selecciona Rectángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-rectangulo"]');

    await boton?.trigger('click');

    const input1 = wrapper.find('[data-test="r-base"]');
    const input2 = wrapper.find('[data-test="r-altura"]');
    expect(input1.exists()).toBe(true);
    expect(input2.exists()).toBe(true);
  });
  it('debe calcular correctamente el área del Rectángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-rectangulo"]');

    await boton?.trigger('click');
    const input1 = wrapper.find('[data-test="r-base"]');
    const input2 = wrapper.find('[data-test="r-altura"]');
    await input1.setValue(5);
    await input2.setValue(2);

    const area = wrapper.get('[data-test="p-area"]');
    expect(area.text()).toContain('10');
  });
  it('debe mostrar la fórmula correcta del Rectángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-rectangulo"]');

    await boton?.trigger('click');

    const formula = wrapper.get('[data-test="p-formula"]');
    expect(formula.text()).toContain('A = base × altura');
  });
  // ---------------- Circulo ---------------- //
  it('debe mostrar un input cuando se selecciona Circulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-circulo"]');

    await boton?.trigger('click');

    const input = wrapper.find('[data-test="c-radio"]');
    expect(input.exists()).toBe(true);
  });
  it('debe calcular correctamente el área del Círculo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-circulo"]');

    await boton?.trigger('click');
    const input = wrapper.find('[data-test="c-radio"]');
    await input.setValue(5);

    const area = wrapper.get('[data-test="p-area"]');
    expect(area.text()).toContain('78.54');
  });
  it('debe mostrar la fórmula correcta del Círculo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-circulo"]');

    await boton?.trigger('click');

    const formula = wrapper.get('[data-test="p-formula"]');
    expect(formula.text()).toContain('A = π × radio²');
  });
  // ---------------- Triangulo ---------------- //
  it('debe mostrar dos inputs cuando se selecciona Triángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-triangulo"]');

    await boton?.trigger('click');

    const input1 = wrapper.find('[data-test="t-base"]');
    const input2 = wrapper.find('[data-test="t-altura"]');
    expect(input1.exists()).toBe(true);
    expect(input2.exists()).toBe(true);
  });
  it('debe calcular correctamente el área del Triángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-triangulo"]');

    await boton?.trigger('click');
    const input1 = wrapper.find('[data-test="t-base"]');
    const input2 = wrapper.find('[data-test="t-altura"]');
    await input1.setValue(3);
    await input2.setValue(5);

    const area = wrapper.get('[data-test="p-area"]');
    expect(area.text()).toContain('7.50');
  });
  it('debe mostrar la fórmula correcta del Triángulo', async () => {
    const wrapper = mount(CalculadoraArea);
    const boton = wrapper.get('[data-test="bt-triangulo"]');

    await boton?.trigger('click');

    const formula = wrapper.get('[data-test="p-formula"]');
    expect(formula.text()).toContain('A = (base × altura) / 2');
  });
});
