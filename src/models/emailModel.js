const sampleEmails = [
  {
    id: 1,
    from: 'cliente@example.com',
    subject: 'Consulta de producto',
    qualityTarget: 'alta'
  }
];

function getInbox() {
  return sampleEmails;
}

module.exports = {
  getInbox
};
