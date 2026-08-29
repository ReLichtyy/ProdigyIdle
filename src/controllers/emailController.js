const emailModel = require('../models/emailModel');
const emailView = require('../views/emailView');

function getInboxView() {
  const emails = emailModel.getInbox();
  return emailView.renderInbox(emails);
}

module.exports = {
  getInboxView
};
