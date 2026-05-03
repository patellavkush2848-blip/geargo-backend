const router = require('express').Router();

const equipment = [
  { id: 1, name: "RED V-RAPTOR 8K", cat: "Camera", price: "₹8,500/day" },
  { id: 2, name: "ARRI SkyPanel S60", cat: "Lighting", price: "₹3,200/day" },
  { id: 3, name: "DJI Ronin 4D", cat: "Stabilizer", price: "₹4,800/day" },
  { id: 4, name: "Sennheiser MKH 416", cat: "Audio", price: "₹1,200/day" },
];

// GET all equipment
router.get('/', (req, res) => {
  res.json(equipment);
});

module.exports = router;