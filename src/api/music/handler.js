const Kuroshiro = require('kuroshiro').default;
const KuromojiAnalyzer = require('kuroshiro-analyzer-kuromoji');

class MusicHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;
    this.getAlbumsHandler = this.getAlbumsHandler.bind(this);
    this.getAlbumByIdHandler = this.getAlbumByIdHandler.bind(this);
    this.deleteAlbumHandler = this.deleteAlbumHandler.bind(this);
    this.postAlbumHandler = this.postAlbumHandler.bind(this);
    this.putAlbumHandler = this.putAlbumHandler.bind(this);
    this.getSongsHandler = this.getSongsHandler.bind(this);
    this.getSongByIdHandler = this.getSongByIdHandler.bind(this);
    this.postSongHandler = this.postSongHandler.bind(this);
    this.putSongHandler = this.putSongHandler.bind(this);
    this.indexHandler = this.indexHandler.bind(this);
    this.deleteSongHandler = this.deleteSongHandler.bind(this);
    this.kuroshiro = new Kuroshiro();
    this.init();

    this.postToRomajiHandler = this.postToRomajiHandler.bind(this);
  }
  async indexHandler(response, h) {
    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Kawai Lyrics</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      body {
        margin: 0;
        font-family: 'Inter', 'Helvetica', Arial, sans-serif;
        background: #eee;
        color: #222;
      }

      .background-jp {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        z-index: 0;
        overflow: hidden;
        pointer-events: none;
      }
      .background-jp-left {
        position: absolute;
        left: -17%;
        top: 40%;
        font-size: 100px;
        color: #222;
        font-weight: bold;
        transform: translateY(-50%) rotate(-90deg);
        letter-spacing: 10px;
        user-select: none;
      }
      .background-jp-right {
        position: absolute;
        right: -17%;
        top: 65%;
        font-size: 100px;
        color: #222;
        font-weight: bold;
        transform: translateY(-50%) rotate(90deg);
        letter-spacing: 10px;
        user-select: none;
      }

      .container {
        position: relative;
        z-index: 2;
        max-width: 900px;
        margin: 0 auto;
        padding: 48px 16px 16px 16px;
      }
      h1 {
        text-align: center;
        font-size: 2.2rem;
        letter-spacing: 1px;
        margin-bottom: 10px;
      }
      .subtitle {
        text-align: center;
        color: #606060;
        font-size: 1rem;
        margin-bottom: 32px;
      }

      .toggle-row {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-bottom: 30px;
      }
      .toggle-btn {
        border: none;
        background: #191919;
        color: #fff;
        padding: 10px 32px;
        border-radius: 22px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        opacity: 0.8;
        transition: background 0.2s, opacity 0.2s;
        margin: 0 7px;
      }
      .toggle-btn.active,
      .toggle-btn:focus {
        background: #fff;
        color: #191919;
        border: 2px solid #191919;
        opacity: 1;
      }

      .cards-row {
        display: flex;
        gap: 24px;
        justify-content: center;
        margin-bottom: 32px;
        flex-wrap: wrap;
      }
      .textarea-input {
        min-height: 220px;
        outline: unset;
        padding-top: 1.2em;
      }
      .card {
        background: #191919;
        color: #fff;
        border-radius: 20px;
        padding: 28px 24px 20px 24px;
        box-shadow: 0 5px 16px #0000000d;
        font-size: 1.1rem;
        letter-spacing: 0.2px;
        line-height: 1.8;
        position: relative;
        flex: 1;
      }

      .card .tag {
        display: inline-block;
        background: #262626;
        color: #fff;
        font-size: 0.9rem;
        border-radius: 8px;
        padding: 3px 14px 3px 10px;
        position: absolute;
        top: 14px;
        left: 18px;
        letter-spacing: 1.5px;
        opacity: 0.86;
        font-weight: bold;
      }

      .card .tag.jp {
        font-family: 'Noto Sans JP', sans-serif;
        font-size: 1.2rem;
        left: 16px;
        background: #242424;
        padding: 2px 14px 2px 10px;
      }

      .card p {
        margin: 15px 0 0 0;
        font-size: 1.06rem;
        letter-spacing: normal;
        word-break: break-word;
      }

      .change-btn-row {
        text-align: center;
      }
      .change-btn:active {
        scale: 0.9;
      }
      .change-btn:hover {
        background-color: #eee;
        color: #222;
        border: 1px solid #222;
      }
      .change-btn {
        font-weight: bold;
        font-size: 1.1rem;
        background: #222;
        color: #fff;
        border: none;
        border-radius: 18px;
        padding: 8px 32px;
        cursor: pointer;
        margin-bottom: 10px;
        transition: background 0.17s;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .change-btn:active {
        opacity: 0.9;
        background: #111;
      }
      .icon-lang {
        font-size: 1.3em;
        margin-right: 3px;
      }

      .corner-tag {
        position: fixed;
        bottom: 20px;
        right: 32px;
        color: #222;
        font-family: 'Noto Sans JP', sans-serif;
        font-size: 2.2rem;
        font-weight: 700;
        opacity: 0.17;
        z-index: 5;
        user-select: none;
        letter-spacing: 5px;
      }

      @media (max-width: 900px) {
        .cards-row {
          flex-direction: column;
          align-items: center;
        }
        .card {
          max-width: 95vw;
          min-width: 220px;
        }
      }
    </style>
    <link
      href="https://fonts.googleapis.com/css?family=Inter:400,700&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div class="background-jp">
      <div class="background-jp-left">日本の歌</div>
      <div class="background-jp-right">日本の歌</div>
    </div>
    <div class="container">
      <h1>KAWAI LYRICS</h1>
      <div class="subtitle">
        Convert Japanese characters into Romaji effortlessly, helping you read
        and practice with ease
      </div>
      <div class="toggle-row">
        <button class="toggle-btn active">Romaji</button>
        <span style="font-size: 1.3em; color: #999">&#8594;</span>
        <button class="toggle-btn">Japanese</button>
      </div>
      <div class="cards-row">
        <div class="card">
          <div class="tag jp" id="tag-1">あ <span>0</span></div>

          <div
            contenteditable="true"
            oninput="changeTag('tag-1')"
            class="textarea-input"
          ></div>
        </div>
        <div class="card">
          <div class="tag jp" id="tag-2">あ <span>0</span></div>
          <div
            contenteditable="true"
            oninput="changeTag('tag-2')"
            class="textarea-input"
            id="resultArea"
          ></div>
        </div>
      </div>
      <div class="change-btn-row">
        <button class="change-btn" id="changeButton" onclick="clickMe()">
          <span
            class="icon-lang"
            style="display: flex; justify-content: center; align-items: center"
            ><svg
              style="width: 20px; height: 20px"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802"
              />
            </svg> </span
          >Change
        </button>
      </div>
    </div>
    <div class="corner-tag">歌詞</div>
    <script src="https://unpkg.com/axios/dist/axios.min.js"></script>

    <script>
      function changeTag(id) {
        const tag = document.getElementById(id);
        const inputan = tag.nextElementSibling.textContent;
        tag.querySelector('span').textContent = inputan.length;
        clickMe();
      }
      async function clickMe() {
        const result = await sendTextToServer(
          document.querySelector('.textarea-input').textContent
        );
        document.getElementById('resultArea').textContent = result;
        document
          .getElementById('resultArea')
          .previousElementSibling.querySelector('span').textContent =
          result.length;
      }
      async function sendTextToServer(text) {
        if (!text) return;
        try {
          const response = await axios.post('http://localhost:3001/to-romaji', {
            text: text,
          });

          return response.data.data.romaji;
        } catch (error) {
          alert('Fail ! Try Again');
        }
      }
      document.querySelectorAll('.textarea-input').forEach((el) => {
        el.addEventListener('paste', function (e) {
          e.preventDefault(); // cegah paste bawaan
          const text = (e.clipboardData || window.clipboardData).getData(
            'text/plain'
          );
          document.execCommand('insertText', false, text); // masukkan teks polos saja
        });
      });
    </script>
  </body>
</html>
`;
  }
  async init() {
    await this.kuroshiro.init(new KuromojiAnalyzer());
  }

  async postToRomajiHandler(request, h) {
    const { text } = request.payload;
    if (!text) {
      return h
        .response({
          status: 'fail',
          message: 'text is required',
        })
        .code(400);
    }
    const romaji = await this.kuroshiro.convert(text, {
      to: 'romaji',
      mode: 'spaced',
    });
    return {
      status: 'success',
      data: { original: text, romaji },
    };
  }
  async getAlbumByIdHandler(request, h) {
    const { id } = request.params;
    const album = await this._service.getAlbumById(id);
    const response = h.response({
      status: 'success',
      message: 'Album berhasil Ditampilkan',
      data: { album },
    });
    response.code(200);
    return response;
  }

  async getAlbumsHandler(request, h) {
    const album = await this._service.getAlbums();
    const response = h.response({
      status: 'success',
      message: 'Albums berhasil Ditampilkan',
      data: { album },
    });
    response.code(200);
    return response;
  }
  async postAlbumHandler(request, h) {
    this._validator.validateAlbumPayload(request.payload);
    const { name = 'untitled', year } = request.payload;
    const albumId = await this._service.addAlbum({ name, year });
    const response = h.response({
      status: 'success',
      message: 'Albums berhasil Ditambahkan',
      data: { albumId },
    });
    response.code(201);
    return response;
  }
  async deleteAlbumHandler(request, h) {
    const { id } = request.params;
    await this._service.deleteAlbumById(id);
    return {
      status: 'success',
      message: 'Albums berhasil dihapus',
    };
  }
  async putAlbumHandler(request, h) {
    const { id } = request.params;
    this._validator.validateAlbumPayload(request.payload);
    await this._service.editAlbumById(id, request.payload);
    return {
      status: 'success',
      message: 'Albums berhasil diubah',
    };
  }
  /*------------------------SONGS-----------------------------*/
  async getSongsHandler(request, h) {
    const { title = '', performer = '' } = request.query;
    const songs = await this._service.getSongs({ title, performer });

    return h
      .response({
        status: 'success',
        data: { songs },
      })
      .code(200);
  }
  async getSongByIdHandler(request, h) {
    const { id } = request.params;
    const song = await this._service.getSongById(id);
    const response = h.response({
      status: 'success',
      message: 'Lagu Berhasil Ditampilkan',
      data: { song },
    });

    response.code(200);
    return response;
  }
  async postSongHandler(request, h) {
    this._validator.ValidateSongPayload(request.payload);
    const {
      title = 'untitled',
      year,
      genre,
      performer,
      duration,
      albumId,
    } = request.payload;
    const songId = await this._service.addSong({
      title,
      year,
      genre,
      performer,
      duration,
      albumId,
    });
    console.log(albumId);
    const response = h.response({
      status: 'success',
      message: 'Lagu Berhasil Ditambahkan',
      data: { songId },
    });
    response.code(201);
    return response;
  }
  async putSongHandler(request, h) {
    this._validator.ValidateSongPayload(request.payload);

    const { id } = request.params;
    await this._service.editSongById(id, request.payload);
    return {
      status: 'success',
      message: 'Lagu berhasil diubah',
    };
  }
  async deleteSongHandler(request, h) {
    const { id } = request.params;
    await this._service.deleteSongById(id);
    return {
      status: 'success',
      message: 'Lagu Berhasil Dihapus',
    };
  }
}

module.exports = MusicHandler;
