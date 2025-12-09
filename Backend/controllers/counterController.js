const Counter = require("../models/Counter");

// Get counter value
exports.getCounter = async (req, res) => {
  const counter = await Counter.findOne();
  if (!counter) return res.json({ value: 0 });
  res.json(counter);
};

// Increment counter
exports.incrementCounter = async (req, res) => {
  let counter = await Counter.findOne();
  if (!counter) {
    counter = new Counter({ value: 1 });
  } else {
    counter.value += 1;
  }
  await counter.save();
  res.json(counter);
};

// Decrement counter
exports.decrementCounter = async (req, res) => {
  let counter = await Counter.findOne();
  if (!counter) {
    counter = new Counter({ value: 0 });
  } else {
    counter.value -= 1;
  }
  await counter.save();
  res.json(counter);
};
