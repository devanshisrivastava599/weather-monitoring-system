const express = require('express');
const { exec } = require('child_process');
const app = express();
const port = 3000;

app.use(express.static(__dirname)); // Serve index.html
app.use(express.json());

app.post('/run', (req, res) => {
    const algo = req.body.algo;

    // Compile and execute the C++ program
    exec(`g++ algorithms.cpp -o algo && ./algo ${algo}`, (err, stdout, stderr) => {
        if (err) {
            res.send("Error executing C++ code: " + stderr);
            return;
        }
        res.send(stdout);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
