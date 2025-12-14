const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

const Schema = mongoose.Schema

const organizationAccountSchema = new Schema({
  // Authentication fields
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: 'ORG_ADMIN',
    enum: ['ORG_ADMIN']
  },
  
  // Organization information
  organizationName: {
    type: String,
    required: true,
    unique: true
  },
  organizationCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  description: {
    type: String,
    maxlength: 1000
  },
  category: {
    type: String,
    required: true,
    enum: ['Academic', 'Sports', 'Arts', 'Cultural', 'Religious', 'Service', 'Special Interest']
  },
  establishedYear: {
    type: Number
  },
  contactEmail: {
    type: String
  },
  contactNumber: {
    type: String
  },
  officeLocation: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true })

// Static signup method
organizationAccountSchema.statics.signup = async function(data) {
  const { email, password, organizationName, organizationCode, category } = data

  // Validation
  if (!email || !password || !organizationName || !organizationCode || !category) {
    throw Error('All required fields must be filled')
  }
  
  if (!validator.isEmail(email)) {
    throw Error('Email not valid')
  }
  
  if (!validator.isStrongPassword(password)) {
    throw Error('Password not strong enough (min 8 chars, uppercase, lowercase, number, symbol)')
  }

  // Check if email already exists
  const emailExists = await this.findOne({ email })
  if (emailExists) {
    throw Error('Email already in use')
  }

  // Check if organization name already exists
  const nameExists = await this.findOne({ organizationName })
  if (nameExists) {
    throw Error('Organization name already in use')
  }

  // Check if organization code already exists
  const codeExists = await this.findOne({ organizationCode: organizationCode.toUpperCase() })
  if (codeExists) {
    throw Error('Organization code already in use')
  }

  // Hash password
  const salt = await bcrypt.genSalt(10)
  const hash = await bcrypt.hash(password, salt)

  const org = await this.create({ 
    email, 
    password: hash,
    organizationName,
    organizationCode: organizationCode.toUpperCase(),
    category,
    role: 'ORG_ADMIN'
  })

  return org
}

// Static login method
organizationAccountSchema.statics.login = async function(email, password) {
  if (!email || !password) {
    throw Error('All fields must be filled')
  }

  const org = await this.findOne({ email, role: 'ORG_ADMIN' })
  if (!org) {
    throw Error('Incorrect email or not an organization account')
  }

  if (!org.isActive) {
    throw Error('Organization is deactivated')
  }

  const match = await bcrypt.compare(password, org.password)
  if (!match) {
    throw Error('Incorrect password')
  }

  return org
}

module.exports = mongoose.model('OrganizationAccount', organizationAccountSchema)