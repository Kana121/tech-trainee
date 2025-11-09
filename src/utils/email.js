export const openEmail = (to, subject = 'Inquiry about Tech Trainee', body = '') => {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  const url = `mailto:${to}?subject=${encodedSubject}&body=${encodedBody}`;
  window.location.href = url;
};

export const openSupportEmail = (subject, body = '') => {
  const supportEmail = 'rajashekarbandi10@gmail.com';
  openEmail(supportEmail, subject, body);
};

export const openAdmissionsEmail = (courseTitle = '') => {
  const admissionsEmail = 'rajashekarbandi10@gmail.com';
  const subject = courseTitle 
    ? `Admission Inquiry: ${courseTitle}`
    : 'Admission Inquiry';
  
  const body = courseTitle
    ? `Hello Tech Trainee Team,\n\nI am interested in enrolling in the "${courseTitle}" course. Please provide me with more information about:\n\n- Course curriculum\n- Duration and schedule\n- Fees and payment options\n- Admission process\n\nThank you!`
    : 'Hello Tech Trainee Team,\n\nI am interested in your courses. Please provide me with more information.\n\nThank you!';
  
  openEmail(admissionsEmail, subject, body);
};

export const openContactEmail = (name, email, message) => {
  const subject = `Contact Form: Message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  openSupportEmail(subject, body);
};