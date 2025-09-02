const express = require('express');
const Blockchain = require('./blockchain');
const app = express();
app.use(express.json());

const blockchain = new Blockchain();

app.get('/chain', (req, res) => {
  res.json(blockchain.chain);
});

app.post('/transaction', (req, res) => {
  const { from, to, amount } = req.body;
  blockchain.createTransaction({ from, to, amount });
  res.json({ message: 'Transaction created successfully' });
});

app.get('/balance/:address', (req, res) => {
  const address = req.params.address;
  const balance = blockchain.getBalanceOfAddress(address);
  res.json({ balance });
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
