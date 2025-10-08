const express = require('express');
const path = require('path');
const app = express();

// palvele juuren staattiset tiedostot (index.html yms.)
app.use(express.static(path.join(__dirname)));

app.get('/health', (_, res) => res.send('OK'));
const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Server running on port ${port}`));
