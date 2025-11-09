export const openWhatsApp = (message = 'Hello! I am interested in Tech Trainee courses. Can you provide more information?') => {
  const phoneNumber = '+919177587609';
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, '_blank');
};

export const openWhatsAppWithCourse = (courseTitle) => {
  const message = `Hello! I'm interested in the "${courseTitle}" course. Can you provide more details about curriculum, duration, and pricing?`;
  openWhatsApp(message);
};

export const openWhatsAppWithSupport = () => {
  const message = 'Hello! I need support with my Tech Trainee account or course.';
  openWhatsApp(message);
};