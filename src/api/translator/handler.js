const Kuroshiro = require('kuroshiro');
const KuromojiAnalyzer = require('kuroshiro-analyzer-kuromoji');

class TranslatorHandler {
  constructor() {
    this.kuroshiro = new Kuroshiro();
    this.init();

    this.postToRomajiHandler = this.postToRomajiHandler.bind(this);
  }

  async init() {
    await this.kuroshiro.init(new KuromojiAnalyzer());
  }
}

module.exports = TranslatorHandler;
