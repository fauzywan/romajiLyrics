require('dotenv').config();
const music = require('./api/music');
const Hapi = require('@hapi/hapi');
const MusicService = require('./service/postgres/MusicService');
const ClientError = require('./exceptions/ClientError');
const MusicValidator = require('../validator/music');

const init = async () => {
  const musicService = new MusicService();
  const server = Hapi.server({
    port: process.env.PORT,
    host: process.env.HOST,
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });
  await server.register({
    plugin: music,
    options: {
      service: musicService,
      validator: MusicValidator,
    },
  });
  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
  server.ext('onPreResponse', (request, h) => {
    const { response } = request;

    if (response instanceof ClientError) {
      const newResponse = h.response({
        status: 'fail',
        message: response.message,
      });
      newResponse.code(response.statusCode);
      return newResponse;
    }
    return h.continue;
  });
};
init();
