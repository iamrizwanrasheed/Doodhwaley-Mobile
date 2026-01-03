const express = require('express');
const router = express.Router();
const Subscription = require('../Models/Subscription');
const {processSubscriptions} = require('../Services/CronJob');

// Create a new subscription
router.post('/', async (req, res) => {
  try {
    const subscription = new Subscription(req.body);
    await subscription.save();
    res.status(201).json(subscription);
  } catch (error) {
    res.status(400).json({message: error.message});
  }
});

// Get all subscriptions for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const subscriptions = await Subscription.find({userId: req.params.userId})
      .populate('productId')
      .sort({createdAt: -1});
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Get all active subscriptions
router.get('/active', async (req, res) => {
  try {
    const subscriptions = await Subscription.find({status: 'active'})
      .populate('productId')
      .populate('userId');
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Get a specific subscription
router.get('/:id', async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id)
      .populate('productId')
      .populate('userId');
    if (!subscription) {
      return res.status(404).json({message: 'Subscription not found'});
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Update a subscription
router.put('/:id', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new: true},
    );
    if (!subscription) {
      return res.status(404).json({message: 'Subscription not found'});
    }
    res.json(subscription);
  } catch (error) {
    res.status(400).json({message: error.message});
  }
});

// Cancel a subscription
router.delete('/:id', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      {status: 'cancelled'},
      {new: true},
    );
    if (!subscription) {
      return res.status(404).json({message: 'Subscription not found'});
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Pause a subscription
router.post('/:id/pause', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      {status: 'paused'},
      {new: true},
    );
    if (!subscription) {
      return res.status(404).json({message: 'Subscription not found'});
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Resume a subscription
router.post('/:id/resume', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      {status: 'active'},
      {new: true},
    );
    if (!subscription) {
      return res.status(404).json({message: 'Subscription not found'});
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

// Manual trigger for subscription processing (for testing)
router.post('/process', async (req, res) => {
  try {
    await processSubscriptions();
    res.json({message: 'Subscription processing completed'});
  } catch (error) {
    res.status(500).json({message: error.message});
  }
});

module.exports = router;
