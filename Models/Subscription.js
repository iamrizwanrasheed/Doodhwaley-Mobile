const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  address: {
    type: String,
    required: true,
  },
  subscriptionType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: true,
  },
  selectedDates: [
    {
      type: String, // Format: YYYY-MM-DD
    },
  ],
  selectedDays: [
    {
      type: String,
      enum: [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
    },
  ],
  startDate: {
    type: Date,
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'cancelled'],
    default: 'active',
  },
  price: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
subscriptionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Indexes for better query performance
subscriptionSchema.index({userId: 1, status: 1});
subscriptionSchema.index({status: 1});
subscriptionSchema.index({startDate: 1});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

module.exports = Subscription;
