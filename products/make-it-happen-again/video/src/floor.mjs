// The hangar floor is the memory map. One square is 256 bytes; a column is 16 squares deep (4 KB);
// an address runs down a column from the back row to the front row, then on to the next column.
// World units: one square is 1 x 1. Columns run along +X from address 0; rows run along +Z from the back (Z = -16) to the front (Z = 0).
// Shared by the scenes (src/world.tsx) and tools/values-check.mjs, which compares it with check/check.py.
export const SQ = 256, ROWS = 16, COL_BYTES = SQ * ROWS;
export const FLASH_COLS = 16, RAM_COLS = 8, BARE_COLS = 8;
export const RAM_X = FLASH_COLS, BARE_X = FLASH_COLS + RAM_COLS, END_X = BARE_X + BARE_COLS;
export const BACK = -ROWS; // Z of the back edge
/** [column, row] of the square holding an address. */
export const square = (addr) => [Math.floor(addr / COL_BYTES), Math.floor((addr % COL_BYTES) / SQ)];
/** World [x, z] of a square's centre. */
export const sqXZ = (col, row) => [col + 0.5, BACK + row + 0.5];
/** World [x, z] of the centre of the square holding an address. */
export const addrXZ = (addr) => sqXZ(...square(addr));
/** World x of the start of an address's column (the bays are measured along x). */
export const addrX = (addr) => addr / COL_BYTES;
