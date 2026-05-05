const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// ✅ THIS LINE IS VERY IMPORTANT
const studentRoutes = require('./routes/students');
//const studentRoutes = require('./routes/students');

console.log("Loaded:", studentRoutes);
console.log("Type:", typeof studentRoutes);

//app.use('/api/students', studentRoutes);
app.use('/api/students', studentRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});