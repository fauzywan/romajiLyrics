exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable('lyrics', {
    id: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    title: {
      type: 'TEXT',
      notNull: true,
    },

    genre: {
      type: 'TEXT',
      notNull: true,
    },
    performer: {
      type: 'TEXT',
      notNull: true,
    },

    duration: {
      type: 'INTEGER',
      notNull: false,
    },
    spans: {
      type: 'TEXT',
      notNull: false,
    },

    created_at: {
      type: 'TEXT',
      notNull: true,
    },
    updated_at: {
      type: 'TEXT',
      notNull: true,
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('lyrics');
};
