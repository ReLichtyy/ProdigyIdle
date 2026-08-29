const emailController = require('./controllers/emailController');

function run() {
  const inbox = emailController.getInboxView();
  console.log(JSON.stringify(inbox, null, 2));
}

if (require.main === module) {
  run();
}

module.exports = {
  run
};
