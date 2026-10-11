
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const getTopics = (courseName) => {
    const name = courseName.toLowerCase();

    if (name.includes("python")) {
        return [
            {
                title: "Introduction to Python",
                explanation:
                    "Python is a high-level, interpreted programming language. It is widely used in web development, automation, data science and AI.",
                concepts: [
                    "What is Python?",
                    "Features and applications",
                    "Installing Python",
                    "Writing your first Python program"
                ],
                example: 'print("Hello, World!")',
                output: "Hello, World!",
                practice: [
                    "Print your name using Python.",
                    "Write a program to display Hello World."
                ]
            },
            {
                title: "Fundamentals and Basic Concepts",
                explanation:
                    "Python fundamentals include variables, data types, operators and taking input from the user.",
                concepts: [
                    "Variables and naming rules",
                    "int, float, str and bool",
                    "Input and output",
                    "Arithmetic and comparison operators"
                ],
                example: "a = 10\nb = 20\nprint(a + b)",
                output: "30",
                practice: [
                    "Add two numbers entered by the user.",
                    "Swap the values of two variables."
                ]
            },
            {
                title: "Core Concepts",
                explanation:
                    "Core Python concepts help you write programs using conditions, loops, strings and collections.",
                concepts: [
                    "if, elif and else",
                    "for and while loops",
                    "Strings and lists",
                    "Functions"
                ],
                example: "for i in range(1, 4):\n    print(i)",
                output: "1\n2\n3",
                practice: [
                    "Check whether a number is even or odd.",
                    "Find the sum of numbers from 1 to 10."
                ]
            },
            {
                title: "Advanced Concepts",
                explanation:
                    "Advanced Python introduces reusable and structured programming techniques.",
                concepts: [
                    "Object-oriented programming",
                    "Classes and objects",
                    "Inheritance",
                    "Exception handling",
                    "File handling"
                ],
                example: "class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student('Meghana')\nprint(s.name)",
                output: "Meghana",
                practice: [
                    "Create a Student class with name and roll number.",
                    "Write a program using try and except."
                ]
            },
            {
                title: "Practical Applications",
                explanation:
                    "Python can automate repetitive work, process data and connect applications through APIs.",
                concepts: [
                    "File automation",
                    "Working with CSV files",
                    "Using Python libraries",
                    "Basic API requests"
                ],
                example: "numbers = [2, 4, 6]\nprint(sum(numbers))",
                output: "12",
                practice: [
                    "Find the average of a list of numbers.",
                    "Read and display the contents of a text file."
                ]
            },
            {
                title: "Interview Preparation",
                explanation:
                    "Prepare for Python interviews by practising fundamentals, problem-solving and common coding questions.",
                concepts: [
                    "Mutable vs immutable objects",
                    "List vs tuple",
                    "Functions and arguments",
                    "OOP fundamentals",
                    "Time complexity basics"
                ],
                example: "numbers = [10, 20, 30]\nprint(max(numbers))",
                output: "30",
                practice: [
                    "Reverse a string.",
                    "Find the largest element in a list."
                ]
            }
        ];
    }

    if (
        name.includes("data structure") ||
        name.includes("dsa")
    ) {
        return [
            {
                title: "Introduction to Data Structures",
                explanation:
                    "A data structure is a way of organizing and storing data so it can be accessed and modified efficiently.",
                concepts: [
                    "Types of data structures",
                    "Linear vs non-linear structures",
                    "Static vs dynamic structures",
                    "Basic time complexity"
                ],
                example: "int[] numbers = {10, 20, 30};\nSystem.out.println(numbers[0]);",
                output: "10",
                practice: [
                    "Explain arrays and linked lists.",
                    "Find the largest element in an array."
                ]
            },
            {
                title: "Fundamentals and Basic Concepts",
                explanation:
                    "Learn how arrays, strings, searching and sorting form the foundation of problem-solving.",
                concepts: [
                    "Arrays and strings",
                    "Linear search",
                    "Binary search",
                    "Basic sorting algorithms"
                ],
                example: "int[] arr = {4, 2, 8};\nArrays.sort(arr);\nSystem.out.println(Arrays.toString(arr));",
                output: "[2, 4, 8]",
                practice: [
                    "Search for an element in an array.",
                    "Sort an array in ascending order."
                ]
            },
            {
                title: "Core Concepts",
                explanation:
                    "Core data structures help manage collections of data and solve common programming problems.",
                concepts: [
                    "Linked lists",
                    "Stacks and queues",
                    "HashMap and HashSet",
                    "Recursion"
                ],
                example: "Stack<Integer> stack = new Stack<>();\nstack.push(10);\nSystem.out.println(stack.pop());",
                output: "10",
                practice: [
                    "Implement a stack using an array.",
                    "Count the frequency of elements using a map."
                ]
            },
            {
                title: "Advanced Concepts",
                explanation:
                    "Advanced structures and algorithms help solve complex problems efficiently.",
                concepts: [
                    "Trees and binary search trees",
                    "Heaps and priority queues",
                    "Graphs",
                    "Dynamic programming",
                    "Greedy algorithms"
                ],
                example: "int[] dp = new int[6];\ndp[0] = 0;\ndp[1] = 1;\nfor (int i = 2; i < 6; i++) {\n    dp[i] = dp[i - 1] + dp[i - 2];\n}\nSystem.out.println(dp[5]);",
                output: "5",
                practice: [
                    "Find the height of a binary tree.",
                    "Solve Fibonacci using dynamic programming."
                ]
            },
            {
                title: "Practical Applications",
                explanation:
                    "Choose the right data structure based on how the application searches, stores and processes information.",
                concepts: [
                    "Hashing for fast lookup",
                    "Queues for task scheduling",
                    "Trees for hierarchical data",
                    "Graphs for network connections"
                ],
                example: "Map<String, Integer> marks = new HashMap<>();\nmarks.put(\"Meghana\", 90);\nSystem.out.println(marks.get(\"Meghana\"));",
                output: "90",
                practice: [
                    "Design a contact lookup using a HashMap.",
                    "Choose a suitable structure for a browser's back button."
                ]
            },
            {
                title: "Interview Preparation",
                explanation:
                    "Practise common coding patterns and explain the time and space complexity of your solutions.",
                concepts: [
                    "Two-pointer technique",
                    "Sliding window",
                    "Hashing problems",
                    "Binary tree traversal",
                    "Big-O notation"
                ],
                example: "int[] arr = {1, 2, 3, 4};\nint left = 0, right = arr.length - 1;\nwhile (left < right) {\n    int temp = arr[left];\n    arr[left++] = arr[right];\n    arr[right--] = temp;\n}\nSystem.out.println(Arrays.toString(arr));",
                output: "[4, 3, 2, 1]",
                practice: [
                    "Reverse an array using two pointers.",
                    "Find two numbers whose sum equals a target."
                ]
            }
        ];
    }

    // General introductory material for other courses
    return [
        {
            title: `Introduction to ${courseName}`,
            explanation: `${courseName} ante enti, enduku use chestharu, ekkada applications untayo nerchukune introductory topic.`,
            concepts: [
                `What is ${courseName}?`,
                "Important terminology",
                "Main features",
                "Real-world applications"
            ],
            example: `Search for "${courseName} introduction for beginners" to find a course-specific example.`,
            output: "Use the learning links below for examples.",
            practice: [
                `Explain the basic concepts of ${courseName}.`,
                `Give two real-world applications of ${courseName}.`
            ]
        },
        {
            title: "Fundamentals and Basic Concepts",
            explanation: `Ee topic lo ${courseName} ki sambandhinchina foundational concepts nerchukuntaru.`,
            concepts: [
                "Basic terminology",
                "Core principles",
                "Important components",
                "Basic examples"
            ],
            example: `Search for "${courseName} fundamentals examples".`,
            output: "Refer to the topic-specific learning links.",
            practice: [
                `List the important fundamentals of ${courseName}.`,
                "Explain one fundamental concept with an example."
            ]
        },
        {
            title: "Core Concepts",
            explanation: `${courseName} lo main concepts ela work avuthayo ee section lo study cheyyachu.`,
            concepts: [
                "Main concepts",
                "How the components work",
                "Common operations",
                "Practical examples"
            ],
            example: `Search for "${courseName} core concepts examples".`,
            output: "Refer to the topic-specific learning links.",
            practice: [
                `Explain two core concepts of ${courseName}.`,
                "Give an example of a core concept."
            ]
        },
        {
            title: "Advanced Concepts",
            explanation: `Basics complete chesina tarvatha advanced techniques and complex concepts study cheyyali.`,
            concepts: [
                "Advanced terminology",
                "Complex concepts",
                "Best practices",
                "Common challenges"
            ],
            example: `Search for "${courseName} advanced tutorial".`,
            output: "Refer to the topic-specific learning links.",
            practice: [
                `Describe an advanced concept in ${courseName}.`,
                "Explain one challenge and its solution."
            ]
        },
        {
            title: "Practical Applications",
            explanation: `Real-world scenarios lo ${courseName} ni ela apply chestharo ee topic lo nerchukovachu.`,
            concepts: [
                "Real-world use cases",
                "Practical workflows",
                "Tools and techniques",
                "Mini-project ideas"
            ],
            example: `Search for "${courseName} practical projects for beginners".`,
            output: "Refer to the topic-specific learning links.",
            practice: [
                `Suggest a mini-project using ${courseName}.`,
                "Describe how it could solve a real-world problem."
            ]
        },
        {
            title: "Interview Preparation",
            explanation: `${courseName} interviews kosam important concepts revise chesi practice questions solve cheyyali.`,
            concepts: [
                "Frequently asked questions",
                "Important definitions",
                "Scenario-based questions",
                "Practical problem-solving"
            ],
            example: `Search for "${courseName} interview questions and answers".`,
            output: "Use the practice links below to prepare.",
            practice: [
                `Explain the most important concepts in ${courseName}.`,
                `Solve a beginner-level ${courseName} problem.`
            ]
        }
    ];
};

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [selectedTopic, setSelectedTopic] = useState(null);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/courses`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const selectedCourse = response.data.find(
                    (item) => String(item.id) === String(id)
                );

                if (selectedCourse) {
                    setCourse(selectedCourse);
                    setSelectedTopic(null);
                } else {
                    setErrorMessage("Course not found");
                }
            } catch (error) {
                console.error("Course Details Error:", error);
                setErrorMessage(
                    error.response?.data?.message ||
                    "Failed to load course"
                );
            } finally {
                setLoading(false);
            }
        };

        setLoading(true);
        fetchCourse();
    }, [id]);

    if (loading) {
        return (
            <div className="page-container">
                <div className="page-header">
                    <div>
                        <h1>Loading...</h1>
                        <p>Loading course information</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="page-container">
                <div className="page-header">
                    <div>
                        <h1>Course Not Found</h1>
                        <p>{errorMessage}</p>
                    </div>
                    <Link to="/courses" className="cancel-btn">
                        ← Back to Courses
                    </Link>
                </div>
            </div>
        );
    }

    const topics = getTopics(course.course_name);

    const makeSearchUrl = (query) =>
        `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    const topicSearch = selectedTopic
        ? `${course.course_name} ${selectedTopic.title}`
        : course.course_name;

    return (
        <div className="page-container course-details-page">
            <div className="page-header">
                <div>
                    <h1>{course.course_name}</h1>
                    <p>Course learning resources and information</p>
                </div>

                <Link to="/courses" className="cancel-btn">
                    ← Back to Courses
                </Link>
            </div>

            <div className="table-card">
                <h2>Course Information</h2>

                <div className="course-info">
                    <p>
                        <strong>Course Name</strong>
                        {course.course_name}
                    </p>
                    <p>
                        <strong>Course Code</strong>
                        {course.course_code}
                    </p>
                    <p>
                        <strong>Credits</strong>
                        {course.credits}
                    </p>
                </div>
            </div>

            <div className="table-card">
                <h2>Topics &amp; Syllabus</h2>

                <p className="topic-instruction">
                    Study cheyyalanukunna topic meedha click cheyyi.
                </p>

                <ul className="course-topics">
                    {topics.map((topic, index) => (
                        <li key={topic.title}>
                            <button
                                type="button"
                                className={`topic-select-btn ${
                                    selectedTopic?.title === topic.title
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() => setSelectedTopic(topic)}
                            >
                                <span className="topic-check">✓</span>
                                <span>{topic.title}</span>
                                <span className="topic-arrow">→</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {selectedTopic && (
                <div className="table-card topic-study-card">
                    <div className="topic-study-header">
                        <div>
                            <span className="topic-label">
                                SELECTED TOPIC
                            </span>
                            <h2>{selectedTopic.title}</h2>
                            <p>
                                {course.course_name} · Study material
                            </p>
                        </div>

                        <button
                            type="button"
                            className="topic-close-btn"
                            onClick={() => setSelectedTopic(null)}
                        >
                            Close ✕
                        </button>
                    </div>

                    <div className="topic-study-content">
                        <section>
                            <h3>📖 Topic Explanation</h3>
                            <p>{selectedTopic.explanation}</p>
                        </section>

                        <section>
                            <h3>🎯 Key Concepts to Learn</h3>
                            <ul className="study-concepts">
                                {selectedTopic.concepts.map((concept) => (
                                    <li key={concept}>{concept}</li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h3>💻 Example</h3>
                            <pre className="study-code">
                                <code>{selectedTopic.example}</code>
                            </pre>
                            <p>
                                <strong>Expected output / guidance:</strong>
                            </p>
                            <pre className="study-output">
                                {selectedTopic.output}
                            </pre>
                        </section>

                        <section>
                            <h3>✍️ Practice Questions</h3>
                            <ol className="study-questions">
                                {selectedTopic.practice.map((question) => (
                                    <li key={question}>{question}</li>
                                ))}
                            </ol>
                        </section>

                        <section>
                            <h3>🔗 Learn More About This Topic</h3>
                            <div className="course-resources">
                                <a
                                    href={makeSearchUrl(
                                        `${topicSearch} tutorial`
                                    )}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    📚 Read Tutorials
                                </a>

                                <a
                                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                                        `${topicSearch} tutorial`
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    🎥 Watch Videos
                                </a>

                                <a
                                    href={makeSearchUrl(
                                        `${topicSearch} practice questions`
                                    )}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    💡 Practice Online
                                </a>
                            </div>
                        </section>
                    </div>
                </div>
            )}

            <div className="table-card">
                <h2>Study Materials</h2>
                <p>
                    Useful resources to learn{" "}
                    <strong>{course.course_name}</strong>
                    {selectedTopic && (
                        <> — selected topic: <strong>{selectedTopic.title}</strong></>
                    )}
                </p>

                <div className="course-resources">
                    <a
                        href={makeSearchUrl(
                            `${topicSearch} GeeksforGeeks`
                        )}
                        target="_blank"
                        rel="noreferrer"
                    >
                        📚 GeeksforGeeks
                    </a>

                    <a
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                            `${topicSearch} tutorial`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        🎥 YouTube Tutorials
                    </a>

                    <a
                        href={makeSearchUrl(`${topicSearch} tutorial`)}
                        target="_blank"
                        rel="noreferrer"
                    >
                        🔎 Online Tutorials
                    </a>
                </div>
            </div>

            <div className="table-card">
                <h2>Practice &amp; Interview Preparation</h2>

                <div className="course-resources">
                    <a
                        href={makeSearchUrl(
                            `${topicSearch} interview questions`
                        )}
                        target="_blank"
                        rel="noreferrer"
                    >
                        💡 Interview Questions
                    </a>

                    <a
                        href={makeSearchUrl(
                            `${topicSearch} coding practice questions`
                        )}
                        target="_blank"
                        rel="noreferrer"
                    >
                        💻 Coding Practice
                    </a>
                </div>
            </div>
        </div>
    );
}

export default CourseDetails;