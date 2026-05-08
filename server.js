const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
// Railway автоматически выдаст нужный порт через переменную окружения PORT
const PORT = process.env.PORT || 3000;

app.use(cors());

// Делаем папку 'data' публичной
// Теперь файл Tem.sqt будет доступен по адресу: твой-домен/data/Tem.sqt
app.use('/data', express.static(path.join(__dirname, 'data')));

app.get('/', (req, res) => {
    res.send('API для математического тренажёра работает!');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
