document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gpuCheckForm');
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const gpuType = form.elements.gpuType.value;
        const gpuMemory = parseInt(form.elements.gpuMemory.value, 10);
        const modelMemory = parseInt(form.elements.modelMemory.value, 10);

        if (gpuMemory >= modelMemory) {
            resultDiv.textContent = `The GPU can run the LLM model. It has ${gpuMemory} MB of GPU memory and the model requires ${modelMemory} MB of GPU memory.`;
            resultDiv.classList.add('result-positive');
        } else {
            resultDiv.textContent = `The GPU cannot run the LLM model. It has ${gpuMemory} MB of GPU memory but the model requires ${modelMemory} MB of GPU memory.`;
            resultDiv.classList.add('result-negative');
        }
    });
});
