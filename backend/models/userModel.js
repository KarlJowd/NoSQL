const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

const Schema = mongoose.Schema

const memberAccountSchema = new Schema({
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
    default: 'MEMBER',
    enum: ['MEMBER']
  },
  
  // Personal information
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  course: {
    type: String,
    required: true
  },
  yearLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  phoneNumber: {
    type: String
  },
  bio: {
    type: String,
    maxlength: 500
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true })

// Static signup method
memberAccountSchema.statics.signup = async function(data) {
  const { email, password, studentId, firstName, lastName, course, yearLevel } = data

  // Validation
  if (!email || !password || !studentId || !firstName || !lastName || !course || !yearLevel) {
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

  // Check if student ID already exists
  const studentIdExists = await this.findOne({ studentId })
  if (studentIdExists) {
    throw Error('Student ID already in use')
  }

  // Hash password
  const salt = await bcrypt.genSalt(10)
  const hash = await bcrypt.hash(password, salt)

  const member = await this.create({ 
    email, 
    password: hash,
    studentId,
    firstName,
    lastName,
    course,
    yearLevel,
    role: 'MEMBER'
  })

  return member
}

// Static login method
memberAccountSchema.statics.login = async function(email, password) {
  if (!email || !password) {
    throw Error('All fields must be filled')
  }

  const member = await this.findOne({ email, role: 'MEMBER' })
  if (!member) {
    throw Error('Incorrect email or not a member account')
  }

  if (!member.isActive) {
    throw Error('Account is deactivated')
  }

  const match = await bcrypt.compare(password, member.password)
  if (!match) {
    throw Error('Incorrect password')
  }

  return member
}

module.exports = mongoose.model('MemberAccount', memberAccountSchema)