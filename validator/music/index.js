const InvariantError = require('../../src/exceptions/InvariantError');
const { AlbumPayloadScheme, SongPayloadScheme } = require('./scheme');

const MusicValidator = {
  validateAlbumPayload: (payload) => {
    const validationResult = AlbumPayloadScheme.validate(payload);
    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
  ValidateSongPayload: (payload) => {
    const validationResult = SongPayloadScheme.validate(payload);
    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
};

module.exports = MusicValidator;
