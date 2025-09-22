document.addEventListener('DOMContentLoaded', () => {
    const loginContainer = document.getElementById('login-container');
    const adminPanel = document.getElementById('admin-panel');
    const loginBtn = document.getElementById('login-btn');
    const passwordInput = document.getElementById('admin-password');
    const loginMessage = document.getElementById('login-message');

    let adminPassword = '';

    loginBtn.addEventListener('click', async () => {
        adminPassword = passwordInput.value;
        loginMessage.textContent = 'Verificando...';

        try {
            const response = await fetch('/api/admin/stats', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: adminPassword }),
            });

            if (response.ok) {
                loginContainer.style.display = 'none';
                adminPanel.style.display = 'block';
                await loadAdminData();
                await loadSystemInstruction();
            } else {
                loginMessage.textContent = 'Senha incorreta. Tente novamente.';
            }
        } catch (error) {
            loginMessage.textContent = 'Erro ao conectar com o servidor.';
        }
    });

    // Funções para carregar e exibir os dados do admin
    async function loadAdminData() {
        const statsResponse = await fetch('/api/admin/stats', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: adminPassword }),
        });
        const stats = await statsResponse.json();

        document.getElementById('total-conversations').textContent = stats.totalConversations;
        document.getElementById('total-messages').textContent = stats.totalMessages;
        
        const recentList = document.getElementById('recent-list');
        recentList.innerHTML = '';
        stats.recentConversations.forEach(conv => {
            const li = document.createElement('li');
            li.textContent = `ID: ${conv._id}`;
            recentList.appendChild(li);
        });
    }

    // Funções para carregar e atualizar a instrução de sistema
    async function loadSystemInstruction() {
        const instructionResponse = await fetch('/api/admin/system-instruction', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: adminPassword }),
        });
        const instructionData = await instructionResponse.json();
        document.getElementById('system-instruction').value = instructionData.text;
    }

    document.getElementById('save-instruction-btn').addEventListener('click', async () => {
        const newInstruction = document.getElementById('system-instruction').value;
        const statusMessage = document.getElementById('status-message');

        statusMessage.textContent = 'Salvando...';

        const response = await fetch('/api/admin/update-system-instruction', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: adminPassword, text: newInstruction }),
        });

        if (response.ok) {
            statusMessage.textContent = 'Salvo com sucesso!';
        } else {
            statusMessage.textContent = 'Erro ao salvar. Verifique a senha e tente novamente.';
        }
    });
});