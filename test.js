(async function testChallenge() {
    try {
        const wait = (ms) => new Promise(res => setTimeout(res, ms));

        const formData = {
            name: 'John Doe',
            email: 'john.doe@example.com',
            currentAddress: '123 Main St',
            permanentAddress: '456 Secondary St'
        }

        const nameInput = document.querySelector('#userName');
        const emailInput = document.querySelector('#userEmail');
        const currentAddressInput = document.querySelector('#currentAddress');
        const permanentAddressInput = document.querySelector('#permanentAddress');
        const submitButton = document.querySelector('#submit');

        nameInput.value = formData.name;
        emailInput.value = formData.email;
        currentAddressInput.value = formData.currentAddress;
        permanentAddressInput.value = formData.permanentAddress;

        submitButton.click();

        await (500);

        const output = document.querySelector('#output');

        if (!output) {
            throw new Error("Output section is not displayed");
        }

        const validations = [
            { label: 'Name', expected: formData.name, selector: '#name' },
            { label: 'Email', expected: formData.email, selector: '#email' },
            { label: 'Current Address', expected: formData.currentAddress, selector: 'p#currentAddress' },
            { label: 'Permanent Address', expected: formData.permanentAddress, selector: 'p#permanentAddress' },
        ];

        for (const { label, expected, selector } of validations) {
            const element = document.querySelector(selector);
            if (!element || !element.textContent.includes(expected)) {
                throw new Error(`Validation failed for ${label}. Expected ${expected}, but found ${element?.textContent}`);
            }
        }

        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        if (!res.ok) throw new Error(`API Call failed. Status is ${res.status}`);
        const dataRes = await res.json();

        const expectedKeys = ['userId', 'id', 'title', 'body'];
        for (const key of expectedKeys) {
            if (!(key in dataRes)) {
                throw new Error(`Missing key '${key}' in API response.`);
            }
        }

        if (dataRes.id !== 1) {
            throw new Error(`'id' in response is not 1. Found ${dataRes.id}`);
        }

        console.log('✅ All tests passed')
    } catch (err) {
        console.error(err);
    }
})();