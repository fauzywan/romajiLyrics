const { Pool } = require('pg');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');
const { mapAlbumToModel } = require('../../utils');
const { rows } = require('pg/lib/defaults');
const { nanoid } = require('nanoid');
const { mapSongToModel } = require('../../utils/mapSongToModel');
const { mapDetailSongToModel } = require('../../utils/mapDetailSongToModel');
class MusicService {
  constructor() {
    this._pool = new Pool();
  }
  async getAlbums({ title }) {
    const result = await this._pool.query('SELECT * FROM albums');
    return result.rows.map(mapAlbumToModel);
  }
  async getAlbumById(id) {
    const album = await this._pool.query({
      text: 'SELECT * FROM albums WHERE id = $1',
      values: [id],
    });
    const songs = await this._pool.query({
      text: 'SELECT * FROM songs WHERE album_id = $1',
      values: [id],
    });
    console.log(id);
    if (!album.rows.length) {
      throw new NotFoundError('Album Tidak Ditemukan');
    }
    const result = {
      ...album.rows.map(mapAlbumToModel)[0],
      songs: songs.rows.map(mapSongToModel),
    };
    return result;
  }
  async addAlbum({ name, year }) {
    const id = nanoid(16);
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const query = {
      text: `INSERT INTO albums (id, name, year, created_at, updated_at) 
           VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      values: [id, name, year, createdAt, updatedAt],
    };

    const result = await this._pool.query(query);

    if (!result.rows[0].id) {
      throw new InvariantError('Album gagal ditambahkan');
    }

    return result.rows[0].id;
  }
  async editAlbumById(id, { name, year }) {
    const updatedAt = new Date().toISOString();
    const query = {
      text: 'UPDATE albums SET name=$1,year=$2,updated_at=$3 WHERE id=$4 RETURNING id',
      values: [name, year, updatedAt, id],
    };

    const result = await this._pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError('Gagal Memperbarui Album. Id tidak ditemukan');
    }
  }
  async deleteAlbumById(id) {
    const query = {
      text: 'DELETE FROM albums WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError('Album gagal dihapus. Id tidak ditemukan');
    }
  }
  async getSongs({ title = '', performer = '' }) {
    let query = {
      text: 'SELECT id, title, performer FROM songs',
      values: [],
    };

    if (title && performer) {
      query.text += ' WHERE LOWER(title) LIKE $1 AND LOWER(performer) LIKE $2';
      query.values = [
        `%${title.toLowerCase()}%`,
        `%${performer.toLowerCase()}%`,
      ];
    } else if (title) {
      query.text += ' WHERE LOWER(title) LIKE $1';
      query.values = [`%${title.toLowerCase()}%`];
    } else if (performer) {
      query.text += ' WHERE LOWER(performer) LIKE $1';
      query.values = [`%${performer.toLowerCase()}%`];
    }

    const result = await this._pool.query(query);
    return result.rows;
  }
  async getSongById(id) {
    const query = {
      text: 'SELECT * FROM songs WHERE id=$1 ',
      values: [id],
    };
    const result = await this._pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lagu gagal ditampilkan. Id tidak ditemukan');
    }
    return result.rows.map(mapDetailSongToModel)[0];
  }
  async addSong({ title, year, genre, performer, duration, albumId }) {
    const id = nanoid(16);
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;
    const query = {
      text: 'INSERT INTO songs VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id',
      values: [
        id,
        title,
        year,
        genre,
        performer,
        duration,
        albumId,
        createdAt,
        updatedAt,
      ],
    };
    const result = await this._pool.query(query);
    if (!result.rows[0].id) {
      throw new InvariantError('Lagu Gagal Ditambahkan');
    }
    return result.rows[0].id;
  }
  async editSongById(id, { title, year, genre, performer, duration, albumId }) {
    const updatedAt = new Date().toISOString();

    const query = {
      text: 'UPDATE songs SET title=$1,year=$2,genre=$3,performer=$4,duration=$5,album_id=$6,updated_at=$7 WHERE id=$8 RETURNING id',
      values: [title, year, genre, performer, duration, albumId, updatedAt, id],
    };
    const result = await this._pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lagu gagal dihapus. Id tidak ditemukan');
    }
  }
  async deleteSongById(id) {
    const query = {
      text: 'DELETE FROM songs WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await this._pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError('Lagu gagal dihapus. Id tidak ditemukan');
    }
  }
  async getSongsByTitle(title) {
    const query = {
      text: 'SELECT id, title, performer FROM songs WHERE title ILIKE $1',
      values: [`%${title}%`],
    };
    const result = await this._pool.query(query);
    return result.rows;
  }
}

module.exports = MusicService;
