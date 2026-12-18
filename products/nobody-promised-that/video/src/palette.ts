// Nobody Promised That: granite, chalk and steel; rope orange for the chrome; verdict colours for the plates.
export const M = {
  granite: '#2a2d33', rockLo: '#33373f', rock: '#454a54', rockHi: '#5a606c', pale: '#8d9096', deep: '#1a1c21',
  chalk: '#f2efe6', steel: '#b9c4cf', steelLo: '#75808c', steelDk: '#424a54', steelHi: '#eef3f7',
  rope: '#ef8a3c', ropeLo: '#a85520', ropeHi: '#ffc08a',
  sack: '#c4a577', sackLo: '#8d7148', sackHi: '#e0c89e', strap: '#3c7fb1', strapLo: '#235274', strapHi: '#7db4dc',
  brass: '#d6ab4e', brassLo: '#8c6a24', brassHi: '#f6dd95', ink: '#1b1d21', paper: '#efe9db', paperLo: '#cfc6b2',
  ok: '#4fbf85', trust: '#b7a6e8', bad: '#e86a5e', grey: '#9aa3ad', blank: '#d6d3c9',
  wood: '#7d5a3c', woodHi: '#a67c55', woodLo: '#4c3522', coin: '#e7bf5a', coinLo: '#9a7423', snow: '#eef2f6', tin: '#6f8fa3', tinLo: '#3f5868', tinHi: '#a9c3d2',
};
/** the plate colour of each verdict */
export const VC: Record<string, string> = {
  'Proved': M.ok, 'Proved with trusted dependencies': M.trust, 'Domain gap': M.bad, 'Contradicted': M.bad, 'Too weak': M.bad, 'Vacuous': M.grey,
  'Unknown': M.grey, 'Unmapped': M.grey, 'Out of scope': M.grey,
};
