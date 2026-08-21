import 'dotenv/config'
import { PrismaClient } from '../src/generated/prisma/client.js'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'

const url = process.env.DATABASE_URL || 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Clearing database...')
  await prisma.aIInteraction.deleteMany()
  await prisma.resource.deleteMany()
  await prisma.lessonPlan.deleteMany()
  await prisma.learningRecommendation.deleteMany()
  await prisma.learningProfile.deleteMany()
  await prisma.questionResult.deleteMany()
  await prisma.submission.deleteMany()
  await prisma.assessment.deleteMany()
  await prisma.topic.deleteMany()
  await prisma.subject.deleteMany()
  await prisma.student.deleteMany()
  await prisma.class.deleteMany()
  await prisma.user.deleteMany()

  console.log('Seeding demo data...')

  // 1. Create Teacher
  const teacherUser = await prisma.user.create({
    data: {
      name: 'Pooja Sharma',
      email: 'teacher@shikshaai.demo',
      role: 'TEACHER',
      language: 'en',
    },
  })

  // 2. Create Subjects and Topics
  const mathSubject = await prisma.subject.create({
    data: {
      name: 'Mathematics',
      topics: {
        create: [
          { name: 'Fractions' },
          { name: 'Algebra' },
          { name: 'Linear Equations' },
          { name: 'Geometry' },
        ]
      }
    }
  })

  const scienceSubject = await prisma.subject.create({
    data: {
      name: 'Science',
      topics: {
        create: [
          { name: 'Photosynthesis' },
          { name: 'Force and Motion' },
          { name: 'Matter' },
        ]
      }
    }
  })

  // 3. Create Class
  const mathClass = await prisma.class.create({
    data: {
      name: 'Class 7 Mathematics',
      grade: 7,
      subject: 'Mathematics',
      teacherId: teacherUser.id,
    }
  })

  // 4. Create Students (Demo Users)
  const studentsData = [
    { name: 'Aarav Patel', email: 'aarav@shikshaai.demo', level: 'STRUGGLING' },
    { name: 'Priya Shah', email: 'priya@shikshaai.demo', level: 'ADVANCED' },
    { name: 'Rahul Solanki', email: 'rahul@shikshaai.demo', level: 'STRUGGLING' },
    { name: 'Kavya Desai', email: 'kavya@shikshaai.demo', level: 'AVERAGE' },
    { name: 'Dhruv Mehta', email: 'dhruv@shikshaai.demo', level: 'AVERAGE' },
    { name: 'Hetvi Joshi', email: 'hetvi@shikshaai.demo', level: 'AVERAGE' },
  ]

  const students = []
  for (const s of studentsData) {
    const user = await prisma.user.create({
      data: {
        name: s.name,
        email: s.email,
        role: 'STUDENT',
        language: 'en',
        classId: mathClass.id
      }
    })

    const student = await prisma.student.create({
      data: {
        userId: user.id,
        classId: mathClass.id,
        grade: 7,
        learningLevel: s.level
      }
    })
    students.push({ user, student })
  }

  // Find specific student for the "Needs Attention" demo (Aarav Patel)
  const aarav = students.find(s => s.user.name === 'Aarav Patel')
  
  if (aarav) {
    // Create learning profile for Aarav
    await prisma.learningProfile.create({
      data: {
        studentId: aarav.student.id,
        strengths: JSON.stringify(['Geometry']),
        weaknesses: JSON.stringify(['Linear Equations', 'Fractions']),
        supportLevel: 'NEEDS_ATTENTION',
        recommendation: 'Provide remedial practice on linear equations and fraction denominators.'
      }
    })

    // Create a pending recommendation for Aarav
    await prisma.learningRecommendation.create({
      data: {
        studentId: aarav.student.id,
        topic: 'Linear Equations',
        recommendation: 'Complete 15-minute remedial module on variables on both sides.',
        reason: 'Student scored 42% on linear equations and made repeated mistakes isolating variables.',
        status: 'PENDING'
      }
    })
  }

  // Create some assessments and submissions
  const assessment1 = await prisma.assessment.create({
    data: {
      title: 'Mid-term Mathematics Review',
      subject: 'Mathematics',
      topic: 'Mixed',
      classId: mathClass.id,
      createdBy: teacherUser.id,
      questions: JSON.stringify([
        { id: 'q1', type: 'MCQ', text: 'Solve for x: x + 3 = 7', options: ['3', '4', '7', '10'], correctAnswer: '4', topic: 'Linear Equations' },
        { id: 'q2', type: 'MCQ', text: 'Simplify: 1/2 + 1/4', options: ['2/6', '3/4', '1/8', '2/4'], correctAnswer: '3/4', topic: 'Fractions' }
      ])
    }
  })

  // Create submission for Aarav (Poor performance)
  if (aarav) {
    const sub = await prisma.submission.create({
      data: {
        assessmentId: assessment1.id,
        studentId: aarav.student.id,
        score: 42.0 // Example of low score
      }
    })

    await prisma.questionResult.createMany({
      data: [
        { submissionId: sub.id, questionId: 'q1', topic: 'Linear Equations', correct: false, answer: '10' },
        { submissionId: sub.id, questionId: 'q2', topic: 'Fractions', correct: false, answer: '2/6' }
      ]
    })
  }

  // Create submission for Priya (Good performance)
  const priya = students.find(s => s.user.name === 'Priya Shah')
  if (priya) {
    const sub = await prisma.submission.create({
      data: {
        assessmentId: assessment1.id,
        studentId: priya.student.id,
        score: 95.0
      }
    })
    await prisma.questionResult.createMany({
      data: [
        { submissionId: sub.id, questionId: 'q1', topic: 'Linear Equations', correct: true, answer: '4' },
        { submissionId: sub.id, questionId: 'q2', topic: 'Fractions', correct: true, answer: '3/4' }
      ]
    })
  }

  console.log('Seeding completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
