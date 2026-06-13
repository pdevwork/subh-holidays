const { validationResult } = require('express-validator');
const Package = require('../models/Package');

/**
 * @desc    Get all active packages (public)
 * @route   GET /api/packages
 * @access  Public
 */
const getPackages = async (req, res) => {
  try {
    const {
      category,
      featured,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 12,
    } = req.query;

    // Build filter
    const filter = { isActive: true };

    if (category && ['domestic', 'international'].includes(category)) {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort
    let sortObj = {};
    if (sort === 'price_asc') sortObj = { price: 1 };
    else if (sort === 'price_desc') sortObj = { price: -1 };
    else if (sort === 'newest') sortObj = { createdAt: -1 };
    else sortObj = { createdAt: -1 };

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [packages, total] = await Promise.all([
      Package.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Package.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: packages,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Get all packages including inactive (admin)
 * @route   GET /api/packages/admin/all
 * @access  Private
 */
const getAllPackagesAdmin = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 });
    res.json({ success: true, data: packages });
  } catch (error) {
    console.error('Get all packages admin error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Get single package by slug or ID
 * @route   GET /api/packages/:identifier
 * @access  Public
 */
const getPackage = async (req, res) => {
  try {
    const { identifier } = req.params;
    let pkg;

    // Try finding by slug first, then by ID
    pkg = await Package.findOne({ slug: identifier, isActive: true });

    if (!pkg && identifier.match(/^[0-9a-fA-F]{24}$/)) {
      pkg = await Package.findOne({ _id: identifier, isActive: true });
    }

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    res.json({ success: true, data: pkg });
  } catch (error) {
    console.error('Get package error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Create a new package
 * @route   POST /api/packages
 * @access  Private
 */
const createPackage = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const pkg = await Package.create(req.body);

    res.status(201).json({
      success: true,
      data: pkg,
    });
  } catch (error) {
    console.error('Create package error:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A package with a similar title already exists',
      });
    }
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Update a package
 * @route   PUT /api/packages/:id
 * @access  Private
 */
const updatePackage = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    let pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    // Update and regenerate slug if title changed
    Object.assign(pkg, req.body);
    pkg = await pkg.save();

    res.json({ success: true, data: pkg });
  } catch (error) {
    console.error('Update package error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Delete a package
 * @route   DELETE /api/packages/:id
 * @access  Private
 */
const deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    await pkg.deleteOne();

    res.json({
      success: true,
      message: 'Package deleted successfully',
    });
  } catch (error) {
    console.error('Delete package error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * @desc    Toggle package active status
 * @route   PATCH /api/packages/:id/toggle
 * @access  Private
 */
const togglePackage = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    pkg.isActive = !pkg.isActive;
    await pkg.save();

    res.json({
      success: true,
      data: pkg,
      message: `Package ${pkg.isActive ? 'activated' : 'deactivated'} successfully`,
    });
  } catch (error) {
    console.error('Toggle package error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getPackages,
  getAllPackagesAdmin,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  togglePackage,
};
