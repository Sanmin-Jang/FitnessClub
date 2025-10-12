document.addEventListener('DOMContentLoaded', () => {
  console.log('FAQ script loaded, DOM ready');
  const questions = document.querySelectorAll('.faq-question');
  console.log('Detected', questions.length, 'questions');

  if (questions.length === 0) {
    console.error('No elements with class "faq-question" found. Check HTML structure.');
    return;
  }

  questions.forEach(question => {
    console.log('Attaching click handler to:', question.textContent.trim());
    question.addEventListener('click', () => {
      console.log('Click event triggered on:', question.textContent.trim());
      const answer = question.nextElementSibling;
      if (!answer || !answer.classList.contains('faq-answer')) {
        console.error('Invalid answer element for:', question.textContent.trim());
        return;
      }

      const isActive = answer.classList.contains('active');
      console.log('Current state:', isActive ? 'active' : 'inactive');

      if (isActive) {
        console.log('Closing answer for:', question.textContent.trim());
        answer.classList.remove('active');
        question.classList.remove('active');
      } else {

        document.querySelectorAll('.faq-answer').forEach(ans => {
          ans.classList.remove('active');
          ans.previousElementSibling.classList.remove('active');
        });
        console.log('Opening answer for:', question.textContent.trim());
        answer.classList.add('active');
        question.classList.add('active');
      }
    });
  });
});
