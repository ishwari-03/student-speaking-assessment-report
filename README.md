STUDENT SPEAKING ASSESSMENT REPORT

This project is a simple Student Speaking Assessment Report Page inspired by platforms like SpeechAce / IELTS.
It displays a student’s speaking performance using scores, visual indicators, and descriptive feedback.

The project is a functional prototype focused on UI clarity, basic data handling, and clean logic.


FEATURES

1. Overall speaking score (out of 9)

2. Skill-wise scores:
   - Pronunciation
   - Fluency
   - Vocabulary
   - Grammar

3. Visual representation:
   - Progress bars
   - Bar chart (using Chart.js)

4. Automatic descriptive feedback based on score ranges

5. Fully responsive layout:
   - Desktop
   - Tablet
   - Mobile


TECH STACK

- HTML
- CSS
- JavaScript
- Chart.js (for chart visualization)
- JSON (used as a simple data source)


HOW TO RUN THE PROJECT

1. Clone or download the GitHub repository
2. Open the project folder in VS Code
3. Run the project using Live Server

OR

4. Open index.html directly in a browser

No backend server, database, or authentication is required.


WHERE THE SCORES ARE STORED

All student scores are stored in the file:

data.json


Example structure:

{
  "overallScore": 7,
  "skills": {
    "pronunciation": 7.5,
    "fluency": 7,
    "vocabulary": 6.5,
    "grammar": 7
  }
}


When values in data.json are updated, the following are updated automatically:
- Skill progress bars
- Chart values
- Descriptive feedback


HOW FEEDBACK LOGIC WORKS

Descriptive feedback is generated dynamically using simple conditional logic based on the overall score.

Score ranges:

- Score greater than or equal to 8
  Excellent performance with strong control

- Score between 6 and 7.9
  Good performance with minor inaccuracies

- Score less than 6
  Needs improvement

This logic is implemented using basic if-else conditions in JavaScript and updates automatically when score values change.


RESPONSIVENESS

Desktop View:
Text-based content such as student name, scores, progress bars, and feedback is displayed on the left side,
while the chart is displayed on the right side.

Tablet and Mobile View:
All content stacks vertically to maintain readability and usability.
