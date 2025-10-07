const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');
class MusicService {
  constructor() {
    this._notes = [];
  }
}

module.exports = MusicService;
