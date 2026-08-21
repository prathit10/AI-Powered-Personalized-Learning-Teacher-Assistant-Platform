'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function submitAssessment(assessmentId: string, userId: string, answers: Record<string, string>) {
  // 1. Get the assessment
  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId }
  })
  if (!assessment) throw new Error("Assessment not found")

  // 2. Get the student using the userId
  const student = await prisma.student.findUnique({
    where: { userId }
  })
  if (!student) throw new Error("Student not found")

  const questions = JSON.parse(assessment.questions)
  
  // 3. Grade the answers
  let correctCount = 0
  const results = questions.map((q: any) => {
    const isCorrect = answers[q.id] === q.correctAnswer
    if (isCorrect) correctCount++
    return {
      questionId: q.id,
      topic: q.topic,
      correct: isCorrect,
      answer: answers[q.id] || ""
    }
  })

  const score = (correctCount / questions.length) * 100

  // 4. Save the submission
  const submission = await prisma.submission.create({
    data: {
      assessmentId,
      studentId: student.id,
      score,
      results: {
        create: results.map((r: any) => ({
          questionId: r.questionId,
          topic: r.topic,
          correct: r.correct,
          answer: r.answer
        }))
      }
    }
  })

  // 5. Update Analytics if score < 70
  if (score < 70) {
    const profile = await prisma.learningProfile.findUnique({
      where: { studentId: student.id }
    })

    if (profile) {
      const weaknesses = new Set(JSON.parse(profile.weaknesses))
      results.filter((r: any) => !r.correct).forEach((r: any) => weaknesses.add(r.topic))

      await prisma.learningProfile.update({
        where: { studentId: student.id },
        data: {
          weaknesses: JSON.stringify(Array.from(weaknesses)),
          supportLevel: 'NEEDS_ATTENTION'
        }
      })

      await prisma.learningRecommendation.create({
        data: {
          studentId: student.id,
          topic: assessment.topic,
          recommendation: `Provide remedial practice on ${assessment.topic} due to low assessment score.`,
          reason: `Student scored ${score.toFixed(0)}% on recent assessment.`
        }
      })
      
      // Also update the student's overall learning level to STRUGGLING if they keep doing poorly
      await prisma.student.update({
        where: { id: student.id },
        data: { learningLevel: 'STRUGGLING' }
      })
    }
  } else {
    // If they did well, we could update them to AVERAGE or ADVANCED
    await prisma.student.update({
      where: { id: student.id },
      data: { learningLevel: score >= 90 ? 'ADVANCED' : 'AVERAGE' }
    })
  }

  revalidatePath('/student/assessments')
  revalidatePath('/teacher')
  
  return { success: true, score }
}
