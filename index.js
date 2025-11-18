const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Dane
const categories = ['funnyJoke', 'lameJoke'];
const funnyJoke = [
  { joke: 'Dlaczego komputer poszedł do lekarza?', response: 'Bo złapał wirusa!' },
  { joke: 'Dlaczego komputer nie może być głodny?', response: 'Bo ma pełen dysk!' },
  { joke: 'Co mówi jeden bit do drugiego?', response: '„Trzymaj się, zaraz się przestawiamy!”' }
];
const lameJoke = [
  { joke: 'Dlaczego programiści preferują noc?', response: 'Bo w nocy jest mniej bugów do łapania!' },
  { joke: 'Jak nazywa się bardzo szybki programista?', response: 'Błyskawiczny kompilator!' }
];

// Endpoint 1: lista kategorii
app.get('/jokebook/categories', (req, res) => {
  res.json(categories);
});

// Endpoint 2: losowy żart z podanej kategorii
app.get('/jokebook/joke/:category', (req, res) => {
  const category = req.params.category;

  let jokes;
  if (category === 'funnyJoke') {
    jokes = funnyJoke;
  } else if (category === 'lameJoke') {
    jokes = lameJoke;
  } else {
    return res.status(400).json({ error: `no jokes for category ${category}` });
  }

  const randomIndex = Math.floor(Math.random() * jokes.length);
  res.json(jokes[randomIndex]);
});

// Endpoint 3: wszystkie zarty z dane kategorii
app.get('/jokebook/all/:category', (req, res) => {
  const category = req.params.category;

  let jokes;
  if (category === 'funnyJoke') {
    jokes = funnyJoke;
  } else if (category === 'lameJoke') {
    jokes = lameJoke;
  } else {
    return res.status(400).json({ error: `no jokes for category ${category}` });
  }

  res.json(jokes);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
