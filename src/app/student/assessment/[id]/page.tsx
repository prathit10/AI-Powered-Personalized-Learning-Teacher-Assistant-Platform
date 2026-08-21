import { prisma } from '@/lib/prisma'
import AssessmentQuiz from './AssessmentQuiz'
import { notFound } from 'next/navigation'

export default async function AssessmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const assessment = await prisma.assessment.findUnique({
    where: { id }
  })

  if (!assessment) return notFound()

  return <AssessmentQuiz assessment={assessment} />
}
