import * as migration_20260522_222010 from './20260522_222010';

export const migrations = [
  {
    up: migration_20260522_222010.up,
    down: migration_20260522_222010.down,
    name: '20260522_222010'
  },
];
