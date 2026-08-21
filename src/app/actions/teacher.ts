'use server'

import { prisma } from '@/lib/prisma'
import { generateObject } from 'ai'
import { google } from '@ai-sdk/google'
import { z } from 'zod'

export async function getTeacherDashboardData() {
  const teacherClass = await prisma.class.findFirst({
    include: {
      students: {
        include: {
          user: true,
          learningProfile: true
        }
      },
      assessments: {
        include: {
          submissions: true
        }
      }
    }
  })

  if (!teacherClass) return null

  const totalStudents = teacherClass.students.length
  const needsAttention = teacherClass.students.filter(s => s.learningLevel === 'STRUGGLING').length
  const pendingAssessments = teacherClass.assessments.filter(a => a.submissions.length < totalStudents).length

  return {
    className: teacherClass.name,
    totalStudents,
    needsAttention,
    pendingAssessments
  }
}

export async function getTeacherStudents() {
  const students = await prisma.student.findMany({
    include: {
      user: true,
      learningProfile: true
    }
  })
  return students
}

// Zod Schema to strictly enforce the output format from the LLM
const LessonPlanSchema = z.object({
  title: z.string(),
  metadata: z.object({
    grade: z.string(),
    duration: z.string(),
    focus: z.string()
  }),
  objectives: z.array(z.string()),
  materials: z.array(z.string()),
  agenda: z.array(z.object({
    time: z.string(),
    phase: z.string(),
    description: z.string()
  })),
  differentiation: z.object({
    struggling: z.string(),
    advanced: z.string()
  })
})

export async function generateLessonPlan(topic: string, grade: string, duration: string, focus: string) {
  // If the user has provided a Gemini API Key, use the real LLM!
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    try {
      const { object } = await generateObject({
        model: google('gemini-1.5-pro'),
        schema: LessonPlanSchema,
        prompt: `
          You are an expert CBSE/NCERT curriculum teacher and AI Lesson Planner for ShikshaAI.
          Create a highly detailed, specific, and engaging lesson plan for the following parameters:
          - Topic: ${topic}
          - Grade Level: Class ${grade} (NCERT standard)
          - Duration: ${duration}
          - Class Focus Strategy: ${focus}

          Instructions:
          - The 'objectives' must be specific to the concepts of ${topic} for a ${grade}th grader.
          - The 'materials' should list specific things (e.g. "Periodic Table Chart", "Math Manipulatives").
          - The 'agenda' must break the ${duration} into 4 distinct, timed phases (Hook, Instruction, Practice, Assessment). The sum of times must equal ${duration}.
          - The 'differentiation' must provide one highly specific strategy for struggling students, and one for advanced students, tailored explicitly to the ${focus} focus.
          - DO NOT output generic text. Be highly creative, specific, and accurate to the subject matter.
        `,
      })
      
      return object
    } catch (error) {
      console.error("Gemini API Error:", error)
      // Fallback to mock if API call fails
    }
  }

  // ============================================================================
  // FALLBACK MOCK ENGINE (Runs if no API key is provided)
  // ============================================================================
  await new Promise(resolve => setTimeout(resolve, 3000))
  const lowerTopic = topic.toLowerCase()
  
  // Specific Plan: Chemical Equations
  if (lowerTopic.includes('chemical equation')) {
    return {
      title: `Advanced Lesson Plan: Balancing Chemical Equations`,
      metadata: { grade, duration, focus },
      objectives: [
        `Understand the Law of Conservation of Mass.`,
        `Identify reactants and products in a chemical equation.`,
        `Successfully balance basic chemical equations using coefficients.`
      ],
      materials: [
        "Molecular Model Kits (atoms and bonds)",
        "Balancing Equations Interactive Simulation (PhET)",
        "Whiteboards and dry-erase markers"
      ],
      agenda: [
        {
          time: "5 mins",
          phase: "Hook / Introduction",
          description: `Burn a piece of paper (or show a video). Ask: "Where did the mass go?" Introduce the Law of Conservation of Mass.`
        },
        {
          time: "15 mins",
          phase: "Direct Instruction",
          description: `Define reactants (left) and products (right). Show how to count atoms on each side. Explain that you can only change coefficients, NEVER subscripts.`
        },
        {
          time: "20 mins",
          phase: "Guided Practice & Differentiation",
          description: `Use molecular model kits to physically build H2 + O2 -> H2O. Have students visually see the missing atoms and add molecules to balance them.`
        },
        {
          time: "5 mins",
          phase: "Closure & Assessment",
          description: "Exit ticket: Balance CH4 + O2 -> CO2 + H2O. Assign ShikshaAI digital practice."
        }
      ],
      differentiation: {
        struggling: `Provide a 'T-chart' graphic organizer for counting atoms on the left vs right side. Start with very simple equations (e.g., N2 + H2 -> NH3).`,
        advanced: `Introduce equations involving polyatomic ions that stay intact on both sides, and ask them to balance by treating the ion as a single unit.`
      }
    }
  }

  // Specific Plan: Linear Equations
  if (lowerTopic.includes('linear equation')) {
    return {
      title: `Advanced Lesson Plan: Solving Linear Equations`,
      metadata: { grade, duration, focus },
      objectives: [
        `Understand the concept of isolating a variable.`,
        `Perform inverse operations to solve one-step and two-step equations.`,
        `Verify solutions by substituting the value back into the equation.`
      ],
      materials: [
        "Physical balance scale and weights",
        "Algebra tiles",
        "Interactive Digital Balance Scale on ShikshaAI"
      ],
      agenda: [
        {
          time: "5 mins",
          phase: "Hook / Introduction",
          description: `Place physical weights on a balance scale. Ask what happens if we remove weight from only one side. Relate this to the '=' sign.`
        },
        {
          time: "15 mins",
          phase: "Direct Instruction",
          description: `Demonstrate solving 2x + 4 = 10. Emphasize doing the reverse order of operations (SADMEP) to isolate x.`
        },
        {
          time: "20 mins",
          phase: "Guided Practice & Differentiation",
          description: `Students use Algebra tiles to physically represent equations and 'zero out' the constants before dividing.`
        },
        {
          time: "5 mins",
          phase: "Closure & Assessment",
          description: "Quick quiz: Solve 3x - 5 = 16. Ask students to show their checking step."
        }
      ],
      differentiation: {
        struggling: `Strictly use Algebra tiles so they have a visual, tactile representation of 'x' and '1'. Pair them with a peer tutor.`,
        advanced: `Give them equations with variables on both sides (e.g., 4x + 2 = 2x - 8) and ask them to figure out the first step on their own.`
      }
    }
  }

  // Specific Plan: Fractions
  if (lowerTopic.includes('fraction')) {
    return {
      title: `Advanced Lesson Plan: Adding & Subtracting Fractions`,
      metadata: { grade, duration, focus },
      objectives: [
        `Find the Least Common Multiple (LCM) to create common denominators.`,
        `Add and subtract fractions with unlike denominators.`,
        `Simplify the final answer to its lowest terms.`
      ],
      materials: [
        "Fraction circles/bars (manipulatives)",
        "Pizza ordering word problems worksheet",
        "ShikshaAI Fractions visualizer tool"
      ],
      agenda: [
        {
          time: "5 mins",
          phase: "Hook / Introduction",
          description: `Ask: "If I eat half a pizza, and you eat a third of a pizza, how much is left?" Show how difficult it is without a common slice size.`
        },
        {
          time: "15 mins",
          phase: "Direct Instruction",
          description: `Show the steps to find a common denominator. Visually demonstrate cutting the 1/2 slice and 1/3 slice into 1/6 slices so they can be added.`
        },
        {
          time: "20 mins",
          phase: "Guided Practice & Differentiation",
          description: `Have students use fraction bars to solve problems. Use the 'Pizza Shop' real-world scenario.`
        },
        {
          time: "5 mins",
          phase: "Closure & Assessment",
          description: "Exit ticket: 1/4 + 2/5. Remind them to simplify if possible."
        }
      ],
      differentiation: {
        struggling: `Provide a pre-filled multiplication table so they can easily find LCMs without cognitive overload on basic multiplication facts.`,
        advanced: `Introduce mixed numbers and ask them to add them by first converting to improper fractions.`
      }
    }
  }

  // Fallback Dynamic Plan
  return {
    title: `Advanced Lesson Plan: ${topic}`,
    metadata: {
      grade,
      duration,
      focus
    },
    objectives: [
      `Define and understand the core principles of ${topic} according to the NCERT Class ${grade} syllabus.`,
      `Apply ${topic} concepts to analyze real-world scenarios.`,
      `Demonstrate mastery through formative assessment and peer teaching.`
    ],
    materials: [
      "Interactive Presentation on " + topic,
      "Differentiated Worksheets for " + focus + " pace",
      "Digital Quiz via ShikshaAI"
    ],
    agenda: [
      {
        time: "5 mins",
        phase: "Hook / Introduction",
        description: `Engage students with a surprising fact, short video, or relatable problem involving ${topic}. Ask open-ended questions to assess prior knowledge.`
      },
      {
        time: "15 mins",
        phase: "Direct Instruction",
        description: `Explicitly teach the fundamental rules and vocabulary of ${topic}. Use visual aids and graphic organizers. Break down any complex terms.`
      },
      {
        time: "20 mins",
        phase: "Guided Practice & Differentiation",
        description: `Group students into pairs. Provide targeted support based on ShikshaAI learning profiles. Emphasize the ${focus} focus strategy while they complete practice sets.`
      },
      {
        time: "5 mins",
        phase: "Closure & Assessment",
        description: `Summarize the key takeaways of ${topic}. Administer a quick 2-question exit ticket to gauge understanding before assigning ShikshaAI digital homework.`
      }
    ],
    differentiation: {
      struggling: `Provide visual manipulatives, sentence starters, or a step-by-step checklist. Pair with advanced peers. Simplify the initial examples for ${topic} to build confidence.`,
      advanced: `Assign the extension challenge. Ask them to synthesize the information and explain the 'why' behind ${topic} to the rest of the class.`
    }
  }
}

// Zod Schema to strictly enforce the output format for Assessment Questions
const AssessmentSchema = z.object({
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.string(),
    topic: z.string()
  }))
})

export async function generateAssessment(title: string, topic: string, subject: string, grade: string) {
  // We need a class to attach the assessment to. We will grab the first class for the hackathon scope.
  const teacherClass = await prisma.class.findFirst()
  if (!teacherClass) throw new Error("No class found to attach assessment to.")

  let questionsData: any[] = []

  // If the user has provided a Gemini API Key, use the real LLM!
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    try {
      const { object } = await generateObject({
        model: google('gemini-1.5-pro'),
        schema: AssessmentSchema,
        prompt: `
          You are an expert CBSE/NCERT curriculum teacher and AI Assessment Generator for ShikshaAI.
          Create a 5-question multiple choice quiz for the following parameters:
          - Topic: ${topic}
          - Subject: ${subject}
          - Grade Level: Class ${grade} (NCERT standard)

          Instructions:
          - Generate 5 distinct, grade-appropriate multiple choice questions.
          - Each question should have exactly 4 options.
          - Provide the EXACT string of the correct answer in the 'correctAnswer' field (it must exactly match one of the options).
          - 'id' should be a short unique string like 'q1', 'q2', etc.
          - 'topic' should be a specific sub-topic related to ${topic}.
        `,
      })
      
      questionsData = object.questions
    } catch (error) {
      console.error("Gemini API Error for Assessment:", error)
      // Fallback to mock if API call fails
    }
  }

  // Fallback Mock Engine
  if (questionsData.length === 0) {
    await new Promise(resolve => setTimeout(resolve, 2000))
    questionsData = [
      {
        id: "q1",
        question: `What is the primary concept of ${topic}?`,
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: "Option A",
        topic: topic
      },
      {
        id: "q2",
        question: `Which of the following is a key application of ${topic}?`,
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correctAnswer: "Option 2",
        topic: topic
      },
      {
        id: "q3",
        question: `Identify the correct statement about ${topic}.`,
        options: ["Statement X", "Statement Y", "Statement Z", "Statement W"],
        correctAnswer: "Statement X",
        topic: topic
      },
      {
        id: "q4",
        question: `How does ${topic} relate to real-world scenarios?`,
        options: ["Application A", "Application B", "Application C", "Application D"],
        correctAnswer: "Application C",
        topic: topic
      },
      {
        id: "q5",
        question: `In the context of ${subject}, why is ${topic} important?`,
        options: ["Reason 1", "Reason 2", "Reason 3", "Reason 4"],
        correctAnswer: "Reason 4",
        topic: topic
      }
    ]
  }

  const assessment = await prisma.assessment.create({
    data: {
      title,
      subject,
      topic,
      classId: teacherClass.id,
      createdBy: teacherClass.teacherId, // assuming the first class has a teacherId
      questions: JSON.stringify(questionsData)
    }
  })

  // We revalidate path instead of trying to manually handle Next router cache in server actions
  // The caller will usually redirect or re-fetch.
  return assessment
}
