// Notification config for Coming Into Full Communion.
//
// When a candidate chooses to share their name/email at the start, the app
// sends a one-off, opt-in notification so Father John knows someone has begun.
// It goes to a FREE form-to-email service (Formspree / Web3Forms / FormSubmit).
// Nothing is sent unless the candidate fills the fields in.
//
// To enable: create a free form on https://formspree.io (or web3forms.com)
// addressed to Father John, then paste the endpoint URL here, e.g.
//   https://formspree.io/f/xxxxxxx
// Leave empty to disable the notification entirely (the app still works).
export const NOTIFY_URL = 'https://formspree.io/f/xvkoozdo';
