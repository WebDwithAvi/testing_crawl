const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');

const app = express();
const PORT = 5002;

app.use(cors());

app.get('/run/python', (req, res) => {
  const url = req.query.url || "https://example.com";
  const iterations = req.query.iterations || 1;
  exec(`./run_python.sh "${url}" ${iterations}`, (error, stdout, stderr) => {
    if (error) {
      console.error(`Python error: ${error}`);
      return res.status(500).send(`Python error: ${error.message}`);
    }
    if (stderr) console.error(`Python stderr: ${stderr}`);
    res.send(stdout || 'Python script executed');
  });
});

app.get('/run/ruby', (req, res) => {
  const url = req.query.url || "https://example.com";
  const iterations = req.query.iterations || 1;
  exec(`./run_ruby.sh "${url}" ${iterations}`, (error, stdout, stderr) => {
    if (error) {
      console.error(`Ruby error: ${error}`);
      return res.status(500).send(`Ruby error: ${error.message}`);
    }
    if (stderr) console.error(`Ruby stderr: ${stderr}`);
    res.send(stdout || 'Ruby script executed');
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
