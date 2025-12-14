require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const MemberAccount = require('./models/userModel')
const OrganizationAccount = require('./models/workoutModel')
const OrganizationMembership = require('./models/organizationMembershipModel')

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...')
    
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✓ Connected to MongoDB')

    // Clear existing data
    await MemberAccount.deleteMany({})
    await OrganizationAccount.deleteMany({})
    await OrganizationMembership.deleteMany({})
    console.log('✓ Cleared existing data')

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash('Password123!', salt)

    // Create Organizations
    const csOrg = await OrganizationAccount.create({
      email: 'cs.org@msu.edu',
      password: hashedPassword,
      role: 'ORG_ADMIN',
      organizationName: 'Computer Science Society',
      organizationCode: 'CSS',
      description: 'A student organization dedicated to promoting computer science education and fostering a community of tech enthusiasts.',
      category: 'Academic',
      establishedYear: 2015,
      contactEmail: 'contact@css.msu.edu',
      contactNumber: '+63-917-1234567',
      officeLocation: 'Room 301, Engineering Building'
    })

    const mathOrg = await OrganizationAccount.create({
      email: 'math.club@msu.edu',
      password: hashedPassword,
      role: 'ORG_ADMIN',
      organizationName: 'Mathematics Club',
      organizationCode: 'MATHCLUB',
      description: 'Exploring the beauty of mathematics through problem-solving, competitions, and peer learning.',
      category: 'Academic',
      establishedYear: 2010,
      contactEmail: 'mathclub@msu.edu',
      contactNumber: '+63-917-2345678',
      officeLocation: 'Room 205, Science Building'
    })

    const sportsOrg = await OrganizationAccount.create({
      email: 'varsity@msu.edu',
      password: hashedPassword,
      role: 'ORG_ADMIN',
      organizationName: 'MSU Varsity Team',
      organizationCode: 'VARSITY',
      description: 'Representing MSU in various inter-collegiate sports competitions.',
      category: 'Sports',
      establishedYear: 2005,
      contactEmail: 'varsity@msu.edu',
      contactNumber: '+63-917-3456789',
      officeLocation: 'Sports Complex'
    })

    console.log('✓ Created 3 organizations')

    // Create Members
    const member1 = await MemberAccount.create({
      email: 'juan.delacruz@msu.edu',
      password: hashedPassword,
      role: 'MEMBER',
      studentId: '2021-00001',
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      course: 'BS Computer Science',
      yearLevel: 3,
      phoneNumber: '+63-917-1111111',
      bio: 'Passionate about web development and machine learning.'
    })

    const member2 = await MemberAccount.create({
      email: 'maria.santos@msu.edu',
      password: hashedPassword,
      role: 'MEMBER',
      studentId: '2021-00002',
      firstName: 'Maria',
      lastName: 'Santos',
      course: 'BS Information Technology',
      yearLevel: 2,
      phoneNumber: '+63-917-2222222',
      bio: 'Love coding and solving algorithmic problems.'
    })

    const member3 = await MemberAccount.create({
      email: 'jose.reyes@msu.edu',
      password: hashedPassword,
      role: 'MEMBER',
      studentId: '2021-00003',
      firstName: 'Jose',
      lastName: 'Reyes',
      course: 'BS Mathematics',
      yearLevel: 4,
      phoneNumber: '+63-917-3333333',
      bio: 'Mathematics enthusiast and problem solver.'
    })

    const member4 = await MemberAccount.create({
      email: 'ana.garcia@msu.edu',
      password: hashedPassword,
      role: 'MEMBER',
      studentId: '2021-00004',
      firstName: 'Ana',
      lastName: 'Garcia',
      course: 'BS Physical Education',
      yearLevel: 1,
      phoneNumber: '+63-917-4444444',
      bio: 'Athlete and sports enthusiast.'
    })

    const member5 = await MemberAccount.create({
      email: 'pedro.lopez@msu.edu',
      password: hashedPassword,
      role: 'MEMBER',
      studentId: '2021-00005',
      firstName: 'Pedro',
      lastName: 'Lopez',
      course: 'BS Computer Science',
      yearLevel: 3,
      phoneNumber: '+63-917-5555555',
      bio: 'Full-stack developer and open-source contributor.'
    })

    console.log('✓ Created 5 members')

    // Create Memberships
    await OrganizationMembership.create({
      memberId: member1._id,
      organizationId: csOrg._id,
      position: 'President',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member2._id,
      organizationId: csOrg._id,
      position: 'Vice President',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member5._id,
      organizationId: csOrg._id,
      position: 'Member',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member3._id,
      organizationId: mathOrg._id,
      position: 'President',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member2._id,
      organizationId: mathOrg._id,
      position: 'Member',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member4._id,
      organizationId: sportsOrg._id,
      position: 'Officer',
      isActive: true
    })

    await OrganizationMembership.create({
      memberId: member1._id,
      organizationId: sportsOrg._id,
      position: 'Member',
      isActive: true
    })

    console.log('✓ Created memberships')

    console.log('\n✅ Database seeded successfully!')
    console.log('\n📝 Test Credentials:')
    console.log('\n--- Members ---')
    console.log('Email: juan.delacruz@msu.edu | Password: Password123!')
    console.log('Email: maria.santos@msu.edu | Password: Password123!')
    console.log('Email: jose.reyes@msu.edu | Password: Password123!')
    console.log('Email: ana.garcia@msu.edu | Password: Password123!')
    console.log('Email: pedro.lopez@msu.edu | Password: Password123!')
    console.log('\n--- Organizations ---')
    console.log('Email: cs.org@msu.edu | Password: Password123!')
    console.log('Email: math.club@msu.edu | Password: Password123!')
    console.log('Email: varsity@msu.edu | Password: Password123!')
    console.log('\n')

    process.exit(0)
  } catch (error) {
    console.error('❌ Seeding error:', error)
    process.exit(1)
  }
}

seedData()
