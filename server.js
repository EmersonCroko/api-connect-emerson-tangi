const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Rota de teste (health check)
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Servidor rodando!' });
});

// Rota de cadastro de usuário (POST)
app.post('/api/users', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Dados inválidos. Envie name, email e password.'
        });
    }

    const newUser = {
        id: '123abc',
        name,
        email,
        createdAt: new Date().toISOString()
    };

    res.status(201).json({
        success: true,
        message: 'Usuário criado com sucesso',
        data: newUser
    });
});

// Rota para listar usuários (GET)
app.get('/api/users', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Lista de usuários',
        data: []
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📡 API disponível em http://localhost:${PORT}`);
});