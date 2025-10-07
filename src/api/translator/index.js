const TranslatorHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'translator',
  version: '1.0.0',
  register: async (server) => {
    const handler = new TranslatorHandler();
    server.route(routes(handler));
  },
};
