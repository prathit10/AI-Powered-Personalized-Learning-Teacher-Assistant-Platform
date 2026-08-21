'use server'

import { prisma } from '@/lib/prisma'

export async function getStudentDashboardData() {
  // For the MVP, we just fetch the first student (Aarav Patel) seeded in the DB.
  // In a real app, this would use the logged-in user's ID from session/cookies.
  const student = await prisma.student.findFirst({
    include: {
      user: true,
      learningProfile: true,
      recommendations: {
        where: { status: 'PENDING' }
      }
    }
  })

  return student
}

export async function getCurriculum() {
  const subjects = await prisma.subject.findMany({
    include: {
      topics: true
    }
  })
  return subjects
}

export async function getTopicDetails(topicId: string) {
  const topic = await prisma.topic.findUnique({
    where: { id: topicId },
    include: {
      subject: true
    }
  })
  return topic
}
