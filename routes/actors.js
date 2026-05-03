const router = require('express').Router();
const Actor = require('../models/Actor');

// GET all actors
router.get('/', async (req, res) => {
  try {
    const actors = await Actor.find();
    res.json(actors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new actor
router.post('/', async (req, res) => {
  try {
    const actor = await Actor.create(req.body);
    res.json(actor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE actor
router.delete('/:id', async (req, res) => {
  try {
    await Actor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Actor deleted!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;