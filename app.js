const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello! CI/CD Pipeline is working successfully! after updating');
});

app.get('/health', (req, res) => {
    res.status(200).send('Application is healthy');
});

module.exports = app;

if (require.main === module) {
    app.listen(3000, '0.0.0.0', () => {
        console.log('Application running on port 3000');
    });
}
