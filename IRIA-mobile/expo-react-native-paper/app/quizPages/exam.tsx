import React, { useEffect, useState, memo } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
  Alert,
  BackHandler,
  ActivityIndicator,
  ImageBackground,
  Dimensions,
  Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, FONT, SERVER, URL } from '@/constants/constants'
import { useRouter, useLocalSearchParams } from 'expo-router'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useAnimatedGestureHandler,
} from 'react-native-reanimated'
import {
  PinchGestureHandler,
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from 'react-native-gesture-handler'
import { questionsApi } from '@/lib/apis/api'
import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

// Define types for better readability and safety
interface Option {
  _id: string
  title: string
  correct: boolean // Assuming this property indicates the correct answer
}

interface Question {
  _id: string
  question: string
  image?: string
  options: Option[]
}

// Custom Answer type to store selected option or skip status
type AnswerStatus = Option | 'skipped_twice' | null

// Define the A4 PORTRAIT aspect ratio (height / width)
const A4_PORTRAIT_RATIO = 297 / 210

// Define the scaling factor
const SCALE_FACTOR = 0.75 // 75%

// Get the screen width, considering padding on both sides (20 + 20 = 40)
const availableWidth = Dimensions.get('window').width - 40

// Calculate the dynamic width and height, applying the scale factor
const imageWidth = availableWidth * SCALE_FACTOR
const imageHeight = availableWidth * A4_PORTRAIT_RATIO * SCALE_FACTOR

// Get screen dimensions for modal
const screenWidth = Dimensions.get('window').width
const screenHeight = Dimensions.get('window').height

// ===== SEPARATE IMAGE ZOOM MODAL COMPONENT =====
interface ImageZoomModalProps {
  visible: boolean
  imageUri: string
  onClose: () => void
}

const ImageZoomModal = memo(
  ({ visible, imageUri, onClose }: ImageZoomModalProps) => {
    const scale = useSharedValue(1)
    const savedScale = useSharedValue(1)
    const translateX = useSharedValue(0)
    const translateY = useSharedValue(0)
    const savedTranslateX = useSharedValue(0)
    const savedTranslateY = useSharedValue(0)

    const MIN_SCALE = 1
    const MAX_SCALE = 5

    // Create refs for simultaneous handlers
    const pinchRef = React.useRef()
    const panRef = React.useRef()

    const onPinchGestureEvent = useAnimatedGestureHandler({
      onStart: (_, ctx: any) => {
        ctx.startScale = savedScale.value
      },
      onActive: (event, ctx: any) => {
        const newScale = ctx.startScale * event.scale
        scale.value = Math.min(Math.max(newScale, MIN_SCALE), MAX_SCALE)
      },
      onEnd: () => {
        savedScale.value = scale.value
        if (scale.value < MIN_SCALE) {
          scale.value = withTiming(MIN_SCALE)
          savedScale.value = MIN_SCALE
          translateX.value = withTiming(0)
          translateY.value = withTiming(0)
          savedTranslateX.value = 0
          savedTranslateY.value = 0
        }
      },
    })

    const onPanGestureEvent = useAnimatedGestureHandler({
      onStart: (_, ctx: any) => {
        ctx.startX = savedTranslateX.value
        ctx.startY = savedTranslateY.value
      },
      onActive: (event, ctx: any) => {
        if (scale.value > MIN_SCALE) {
          const maxTranslateX = (screenWidth * scale.value - screenWidth) / 2
          const maxTranslateY = (screenHeight * scale.value - screenHeight) / 2

          const newTranslateX = ctx.startX + event.translationX
          const newTranslateY = ctx.startY + event.translationY

          translateX.value = Math.min(
            Math.max(newTranslateX, -maxTranslateX),
            maxTranslateX,
          )
          translateY.value = Math.min(
            Math.max(newTranslateY, -maxTranslateY),
            maxTranslateY,
          )
        }
      },
      onEnd: () => {
        savedTranslateX.value = translateX.value
        savedTranslateY.value = translateY.value
      },
    })

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    }))

    const resetZoom = () => {
      scale.value = withTiming(MIN_SCALE, { duration: 200 })
      savedScale.value = MIN_SCALE
      translateX.value = withTiming(0, { duration: 200 })
      translateY.value = withTiming(0, { duration: 200 })
      savedTranslateX.value = 0
      savedTranslateY.value = 0
    }

    const closeModal = () => {
      resetZoom()
      onClose()
    }

    // Reset when modal closes
    useEffect(() => {
      if (!visible) {
        resetZoom()
      }
    }, [visible])

    if (!visible) return null

    return (
      <Modal
        visible={visible}
        transparent={true}
        onRequestClose={closeModal}
        animationType="fade"
      >
        {/* CRITICAL: GestureHandlerRootView must wrap modal content on Android */}
        <GestureHandlerRootView style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.95)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Close Button */}
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 50,
                right: 20,
                zIndex: 10,
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                padding: 12,
                borderRadius: 25,
              }}
              onPress={closeModal}
            >
              <Text
                style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}
              >
                ✕
              </Text>
            </TouchableOpacity>

            {/* Reset Zoom Button */}
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 50,
                left: 20,
                zIndex: 10,
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                padding: 12,
                paddingHorizontal: 16,
                borderRadius: 25,
              }}
              onPress={resetZoom}
            >
              <Text
                style={{ color: 'white', fontSize: 14, fontWeight: 'bold' }}
              >
                Reset
              </Text>
            </TouchableOpacity>

            {/* Zoomable Image - Correct nesting order */}
            <PanGestureHandler
              ref={panRef}
              onGestureEvent={onPanGestureEvent}
              simultaneousHandlers={pinchRef}
              minPointers={1}
              maxPointers={1}
              avgTouches
            >
              <Animated.View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <PinchGestureHandler
                  ref={pinchRef}
                  onGestureEvent={onPinchGestureEvent}
                  simultaneousHandlers={panRef}
                >
                  <Animated.View
                    style={{ width: screenWidth, height: screenHeight }}
                  >
                    <Animated.Image
                      source={{ uri: imageUri }}
                      // source={require('../../assets/images/kidney.webp')}
                      style={[
                        {
                          width: '100%',
                          height: '100%',
                        },
                        animatedStyle,
                      ]}
                      resizeMode="contain"
                    />
                  </Animated.View>
                </PinchGestureHandler>
              </Animated.View>
            </PanGestureHandler>

            {/* Instruction Text */}
            <View
              style={{
                position: 'absolute',
                bottom: 30,
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                padding: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}
            >
              <Text style={{ color: 'white', fontSize: 12 }}>
                Pinch to zoom • Drag to move
              </Text>
            </View>
          </View>
        </GestureHandlerRootView>
      </Modal>
    )
  },
)

ImageZoomModal.displayName = 'ImageZoomModal'

export default function QuizScreen() {
  const params = useLocalSearchParams()
  const router = useRouter()
  const [questions, setQuestions] = useState<Question[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0) // Index in the `questions` array
  const [selectedOption, setSelectedOption] = useState<Option | null>(null)
  // Store answers using question._id as key for easier lookup
  const [answers, setAnswers] = useState<Record<string, AnswerStatus>>({})
  const [timeLeft, setTimeLeft] = useState(1200) //
  const [userId, setUserId] = useState<string | null>('')
  const [isImageModalVisible, setIsImageModalVisible] = useState(false)

  // New states for skip logic
  const [skippedCounts, setSkippedCounts] = useState<Record<string, number>>({}) // { questionId: skipCount }
  const [skippedQuestionIdsQueue, setSkippedQuestionIdsQueue] = useState<
    string[]
  >([]) // Queue of question IDs to re-show

  // Flag to indicate if we are currently showing initially skipped questions
  const [showingSkippedQuestions, setShowingSkippedQuestions] = useState(false)

  // @ts-ignore
  const item = params.item ? JSON.parse(params.item) : null

  useEffect(() => {
    const fetchAndSetupQuiz = async () => {
      await SecureStore.getItemAsync('userId').then(setUserId)
      setIsLoading(true)
      try {
        const response: Question[] = await questionsApi(item?._id)
        if (response) {
          setQuestions(response)
          // Initialize answers for all questions as null
          const initialAnswers: Record<string, AnswerStatus> = {}
          response.forEach((q) => (initialAnswers[q._id] = null))
          setAnswers(initialAnswers)
        }
      } catch (error) {
        console.error('Error fetching questionss:', error)
      } finally {
        setTimeout(() => {
          setIsLoading(false)
        }, 2000)
      }
    }

    fetchAndSetupQuiz()
    setTimeLeft(Number(item?.quiz_duration) * 60)
  }, [])

  // Timer useEffect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer)
          Alert.alert('Time is up!', 'The quiz has been completed.')
          handleSubmitQuiz() // Automatically submit when time runs out
          return 0
        }
        return prevTime - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft]) // Re-run if timeLeft changes (e.g., initial set)

  // Back button handler
  useEffect(() => {
    const backAction = () => {
      Alert.alert('Hold on!', 'Do you really want to quit the quiz?', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: 'YES',
          onPress: async () => {
            await handleSubmitQuiz(true)
          },
        },
      ])
      return true
    }
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    )
    return () => backHandler.remove()
  }, [])

  const handleSubmitQuiz = async (
    back: boolean = false,
    finalAnswers?: Record<string, AnswerStatus>,
  ) => {
    const id = await SecureStore.getItemAsync('userId')
    setIsSubmitting(true)

    let correctAnswersCount = 0
    let attemptedAnswersCount = 0
    const totalQuestions = questions.length

    const answersToProcess = finalAnswers || answers

    Object.keys(answersToProcess).forEach((questionId) => {
      const answerStatus = answersToProcess[questionId]
      if (answerStatus && typeof answerStatus !== 'string') {
        attemptedAnswersCount++
        if (answerStatus.correct) {
          correctAnswersCount++
        }
      }
    })

    const payload = {
      userId: id,
      quizDayId: item?._id,
      timeTaken: `${Math.floor((Number(item?.quiz_duration) * 60 - timeLeft) / 60)}:${((Number(item?.quiz_duration) * 60 - timeLeft) % 60).toString().padStart(2, '0')}`,
      totalAnswers: totalQuestions,
      correctAnswers: correctAnswersCount,
      attemptedAnswers: attemptedAnswersCount,
    }

    try {
      const res = await axios.post(`${SERVER}/admin/quiz/save`, payload)

      if (res.status === 200 || res.status === 201) {
        if (back) {
          router.back()
        } else {
          router.replace({
            pathname: '/quizPages/result',
            params: { payload: JSON.stringify(payload) },
          })
        }
      } else {
        Alert.alert(
          'Submission Error',
          'Failed to save quiz results. Please try again.',
        )
      }
      // router.replace({
      //   pathname: '/quizPages/result',
      //   params: { payload: JSON.stringify(payload) },
      // })
    } catch (err: any) {
      console.error(
        'Error saving quiz results:',
        err?.response?.data || err.message,
      )
      Alert.alert(
        'Network Error',
        'Failed to save quiz results. Please check your connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentQuestion: Question | undefined = questions[currentQuestionIndex]

  const handleNext = () => {
    if (!currentQuestion) return // Guard clause

    const questionId = currentQuestion._id
    // Create copies of state to modify before setting
    let nextAnswers = { ...answers }
    let nextSkippedCounts = { ...skippedCounts }
    let nextSkippedQueue = [...skippedQuestionIdsQueue]

    if (selectedOption !== null) {
      // --- User answered the question ---
      nextAnswers[questionId] = selectedOption
      // If this question was in the skipped queue, remove it now that it's answered
      nextSkippedQueue = nextSkippedQueue.filter((id) => id !== questionId)
      delete nextSkippedCounts[questionId] // Clear skip count if answered
    } else {
      // --- User skipped the question ---
      const currentSkipCount = skippedCounts[questionId] || 0
      if (currentSkipCount === 0) {
        // First skip: Add to queue to be shown later
        nextSkippedCounts[questionId] = 1
        if (!nextSkippedQueue.includes(questionId)) {
          nextSkippedQueue.push(questionId)
        }
      } else if (currentSkipCount === 1) {
        // Second skip: Mark as 'skipped_twice' and finalize
        nextAnswers[questionId] = 'skipped_twice'
        nextSkippedCounts[questionId] = 2
        // Remove from queue as it's now finalized
        nextSkippedQueue = nextSkippedQueue.filter((id) => id !== questionId)
      }
    }

    // Set all state updates together
    setAnswers(nextAnswers)
    setSkippedCounts(nextSkippedCounts)
    setSkippedQuestionIdsQueue(nextSkippedQueue)
    setSelectedOption(null) // Reset for the next question

    // --- Determine the next question to display ---
    let nextIdx = -1

    if (!showingSkippedQuestions) {
      // Phase 1: Go through sequential questions first
      for (let i = currentQuestionIndex + 1; i < questions.length; i++) {
        if (nextAnswers[questions[i]._id] === null) {
          nextIdx = i
          break
        }
      }

      // If no more sequential questions, start showing skipped ones
      if (nextIdx === -1) {
        setShowingSkippedQuestions(true)
        for (const skippedId of nextSkippedQueue) {
          if (nextAnswers[skippedId] === null) {
            nextIdx = questions.findIndex((q) => q._id === skippedId)
            break
          }
        }
      }
    } else {
      // Phase 2: Currently showing skipped questions
      const currentSkippedIndexInQueue = nextSkippedQueue.indexOf(questionId)
      for (
        let i = currentSkippedIndexInQueue + 1;
        i < nextSkippedQueue.length;
        i++
      ) {
        const skippedId = nextSkippedQueue[i]
        if (nextAnswers[skippedId] === null) {
          nextIdx = questions.findIndex((q) => q._id === skippedId)
          break
        }
      }

      // If we've exhausted the queue, loop back to the start of the queue to re-show any remaining skipped questions
      if (nextIdx === -1) {
        for (const skippedId of nextSkippedQueue) {
          if (nextAnswers[skippedId] === null) {
            nextIdx = questions.findIndex((q) => q._id === skippedId)
            break
          }
        }
      }
    }

    if (nextIdx !== -1) {
      // There is a next question to show
      setCurrentQuestionIndex(nextIdx)

      // Pre-select the answer if it was previously answered
      const nextQuestionId = questions[nextIdx]._id
      const previouslyAnswered = nextAnswers[nextQuestionId]
      if (previouslyAnswered && typeof previouslyAnswered !== 'string') {
        setSelectedOption(previouslyAnswered as Option)
      } else {
        setSelectedOption(null)
      }
    } else {
      // --- Quiz Finished ---
      // No more unanswered questions in sequence or the skipped queue.
      // Call handleSubmitQuiz and pass the final, updated `nextAnswers` directly.
      handleSubmitQuiz(false, nextAnswers)
    }
  }

  // Helper to determine if the quiz is "finished" for button text
  const isQuizFinished = () => {
    // Check if all questions are either answered or skipped twice
    return questions.every(
      (q) =>
        answers[q._id] !== null &&
        // @ts-ignore
        answers[q._id] !== 'skipped_twice_temp_placeholder',
    )
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`

  // Render current question or loading state
  if (isLoading || isSubmitting) {
    return (
      <ImageBackground
        source={require('../../assets/images/quiz/frame.png')}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'white',
        }}
      >
        <ActivityIndicator color={'white'} />
        <Text
          style={{ fontSize: FONT.subHeading, color: 'white', marginTop: 5 }}
        >
          {isLoading ? 'Loading...' : 'Submitting...'}
        </Text>
      </ImageBackground>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar backgroundColor={COLORS.primary} />

      {/* Header */}
      <View
        style={{
          backgroundColor: COLORS.primary,
          padding: 12,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontSize: FONT.subHeading,
            color: 'white',
            position: 'absolute',
            left: 20,
          }}
        >
          Quiz
        </Text>
        <Text
          style={{
            color: formattedTime.startsWith('0:0') ? 'red' : 'white',
            fontSize: FONT.subHeading,
          }}
        >
          {formattedTime}
        </Text>
      </View>
      {/* Progress Circles */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingVertical: 10,
          flexWrap: 'wrap', // Allow wrapping if many questions
          paddingHorizontal: 10,
        }}
      >
        {questions?.map((q, index) => {
          const answerStatus = answers[q._id]
          const isCurrent = currentQuestionIndex === index
          const isAnswered = answerStatus && typeof answerStatus !== 'string'
          const isSkippedTwice = answerStatus === 'skipped_twice'
          const isInSkippedQueue = skippedQuestionIdsQueue.includes(q._id)

          let backgroundColor = 'white'
          let textColor = COLORS.primary
          let showTick = false
          let showCross = false // For skipped twice

          if (isCurrent) {
            backgroundColor = COLORS.primary_1
          } else if (isAnswered) {
            backgroundColor = COLORS.primary
            showTick = true
          } else if (isSkippedTwice) {
            backgroundColor = '#FFCCCC' // Light red for skipped twice
            textColor = 'red'
            showCross = true
          } else if (isInSkippedQueue) {
            backgroundColor = '#FFFFCC' // Light yellow for skipped once (in queue)
            textColor = COLORS.primary
          }

          return (
            <TouchableOpacity
              key={q._id}
              style={{
                borderWidth: 1,
                borderRadius: 20,
                width: 36,
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: backgroundColor,
                borderColor: COLORS.primary,
                margin: 4, // Add some margin for spacing
              }}
            >
              {showTick ? (
                <Image
                  source={require('../../assets/images/quiz/tick.png')}
                  style={{ height: 20, width: 20 }}
                />
              ) : showCross ? (
                <Text
                  style={{
                    fontWeight: 'bold',
                    color: 'red',
                    fontSize: FONT.small,
                  }}
                >
                  X
                </Text>
              ) : (
                <Text
                  style={{
                    fontWeight: 'bold',
                    color: textColor,
                  }}
                >
                  {index + 1}
                </Text>
              )}
            </TouchableOpacity>
          )
        })}
      </View>

      {/* Question */}
      <ScrollView
        style={{
          flex: 1,
          backgroundColor: COLORS.primary_1,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: FONT.subHeading,
          }}
        >
          {currentQuestionIndex + 1}.
        </Text>
        <Text
          style={{
            fontSize: FONT.subHeading,
            marginBottom: 12,
            fontWeight: '600',
          }}
        >
          {currentQuestion?.question}
        </Text>

        {currentQuestion?.image && (
          <TouchableOpacity
            onPress={() => setIsImageModalVisible(true)}
            activeOpacity={0.8}
            style={{
              alignItems: 'center',
              marginBottom: 16,
              borderRadius: 12,
              width: imageWidth,
              height: imageHeight,
              alignSelf: 'center',
              backgroundColor: '#fff',
              overflow: 'hidden',
            }}
          >
            <Image
              source={{
                uri: `${URL}/${currentQuestion?.image}`,
              }}
              style={{
                width: imageWidth,
                height: imageHeight,
                borderRadius: 12,
              }}
              resizeMode="cover"
            />
            {/* Tap to Enlarge Overlay */}
            <View
              style={{
                position: 'absolute',
                bottom: 8,
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 15,
              }}
            >
              <Text style={{ color: 'white', fontSize: 11 }}>
                Tap to enlarge
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Options */}
        {currentQuestion?.options?.map((option: Option, index: number) => (
          <TouchableOpacity
            key={option._id}
            style={{
              borderWidth: 1.5,
              borderColor: COLORS.primary,
              borderRadius: 30,
              padding: 10,
              paddingHorizontal: 16,
              marginVertical: 4,
              backgroundColor:
                selectedOption?._id === option._id
                  ? COLORS.primary
                  : 'transparent',
            }}
            onPress={() => {
              // Only allow selecting if the question hasn't been skipped twice
              if (answers[currentQuestion._id] !== 'skipped_twice') {
                setSelectedOption(option)
              }
            }}
          >
            <Text
              style={{
                fontSize: FONT.subHeading,
                fontWeight: '600',
                color:
                  selectedOption?._id === option?._id
                    ? 'white'
                    : COLORS.primary,
              }}
            >
              {String.fromCharCode(65 + index)}. {option.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Buttons */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end', // Align to end since "Previous" is removed
          padding: 16,
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.primary,
            padding: 12,
            borderRadius: 8,
            paddingHorizontal: 24,
          }}
          onPress={handleNext}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {selectedOption === null
              ? 'Skip'
              : isQuizFinished()
                ? 'Finish'
                : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Image Zoom Modal */}
      <ImageZoomModal
        visible={isImageModalVisible}
        imageUri={`${URL}/${currentQuestion?.image}`}
        onClose={() => setIsImageModalVisible(false)}
      />
    </SafeAreaView>
  )
}
