// Selecionando os elementos do DOM
const passwordOutput = document.getElementById('password-output');
const copyButton = document.getElementById('copy-button');
const lengthInput = document.getElementById('length');
const uppercaseInput = document.getElementById('uppercase');
const lowercaseInput = document.getElementById('lowercase');
const numbersInput = document.getElementById('numbers');
const symbolsInput = document.getElementById('symbols');
const generateButton = document.getElementById('generate-button');

// Caracteres disponíveis para a senha
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';

// Função para gerar a senha
function generatePassword() {
    let passwordLength = lengthInput.value;
    let charSet = ''; // Conjunto de caracteres a ser usado
    let newPassword = '';

    // Verifica quais checkboxes estão marcados e adiciona os caracteres correspondentes ao charSet
    if (uppercaseInput.checked) {
        charSet += uppercaseChars;
    }
    if (lowercaseInput.checked) {
        charSet += lowercaseChars;
    }
    if (numbersInput.checked) {
        charSet += numberChars;
    }
    if (symbolsInput.checked) {
        charSet += symbolChars;
    }

    // Alerta se nenhuma opção for selecionada
    if (charSet === '') {
        alert('Por favor, selecione pelo menos um tipo de caractere!');
        return;
    }

    // Loop para criar a senha com o comprimento definido
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * charSet.length);
        newPassword += charSet[randomIndex];
    }

    // Exibe a senha gerada na tela
    passwordOutput.textContent = newPassword;
}

// Função para copiar a senha para a área de transferência
function copyPassword() {
    const password = passwordOutput.textContent;

    // Não faz nada se não houver senha para copiar
    if (!password || password === 'Clique em "Gerar" para criar sua senha') {
        return;
    }

    // navigator.clipboard é a forma moderna e segura de copiar
    navigator.clipboard.writeText(password).then(() => {
        // Feedback visual para o usuário
        alert('Senha copiada para a área de transferência!');
    }).catch(err => {
        console.error('Erro ao copiar a senha: ', err);
        alert('Não foi possível copiar a senha.');
    });
}


// Adicionando os event listeners aos botões
generateButton.addEventListener('click', generatePassword);
copyButton.addEventListener('click', copyPassword);
