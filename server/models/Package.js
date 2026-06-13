const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Package title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true, // e.g., "5 Days / 4 Nights"
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'Discount price cannot be negative'],
      default: null,
    },
    category: {
      type: String,
      enum: ['domestic', 'international'],
      required: [true, 'Category is required'],
      lowercase: true,
    },
    highlights: [
      {
        type: String,
        trim: true,
      },
    ],
    inclusions: [
      {
        type: String,
        trim: true,
      },
    ],
    exclusions: [
      {
        type: String,
        trim: true,
      },
    ],
    images: [
      {
        type: String, // URL strings
        trim: true,
      },
    ],
    featured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate slug from title before saving
packageSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Index for searching and filtering
packageSchema.index({ destination: 'text', title: 'text', description: 'text' });
packageSchema.index({ category: 1, isActive: 1 });
packageSchema.index({ featured: 1 });
packageSchema.index({ slug: 1 });

module.exports = mongoose.model('Package', packageSchema);
