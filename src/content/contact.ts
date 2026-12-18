/** Contact form words, shared by the home page and the 3D contact portal. Field errors are in lib/contact-schema.ts. */
export const CONTACT_FORM = {
  name: 'NAME',
  email: 'EMAIL',
  message: 'PROJECT DESCRIPTION',
  submit: 'SEND MESSAGE',
  sendingButton: 'SENDING…',
  sending: 'Sending…',
  invalid: 'Not sent. Fix the fields above and try again.',
  sent: 'Message sent. We will reply by email.',
  serverError: (status: number) => `Not sent: the server answered ${status}. Try again or use the email link below.`,
  unreachable: 'Not sent: the server could not be reached. Try again or use the email link below.',
  privacy: 'We only use your details to reply to you. Nothing is stored on this website.',
  privacyLink: 'Privacy policy',
  linkedin: 'LINKEDIN',
  emailMissing: '[YOUR EMAIL]',
  linkedinMissing: '[YOUR LINKEDIN]',
};
