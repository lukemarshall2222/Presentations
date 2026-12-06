/* Storyboard data for "Errors Flow Backward": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The sin 6x fit, its error curves and the XOR restarts are computed (data.py); DATA below is generated. The video stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { box, pill, arr, line, frag, fragOut, card, check, cross, ring, plane, grid, dot, cells, banner, pl, col, e, samp, curve } = D;
  // text with subscripts: 'w_h' draws the letters after _ as a subscript
  const t = (x, y, s, o = {}) => {
    if (typeof s !== 'string' || !/_[A-Za-z0-9]/.test(s)) return D.t(x, y, s, o);
    const size = o.s || 18, sh = Math.round(size * 0.28);
    const parts = s.split(/_([A-Za-z0-9]+)/);
    const body = parts.map((p, i) => i % 2 ? `<tspan dy="${sh}" font-size="${Math.round(size * 0.72)}">${e(p)}</tspan>` : i ? `<tspan dy="${-sh}">${e(p) || '​'}</tspan>` : e(p)).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"${o.m ? ' class="mono" xml:space="preserve"' : ''}>${body}</text>`;
  };
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });
  const DATA = {"xor":{"seed":0,"W":[[3.218,-7.655,-7.656],[-9.708,6.288,6.288]],"v":[7.222,-14.604,-14.768],"Z":[[0.962,0.0],[0.012,0.032],[0.012,0.032],[0.0,0.946]],"y":[0.001,0.999,0.999,0.001],"fails":14,"ok":[1,0,1,1,1,1,0,1,0,1,0,1,1,1,1,0,0,1,1,1,0,0,1,0,1,1,1,1,1,1,1,0,0,1,1,0,1,1,0,0],"failY":[0.0,0.51,1.0,0.51]},"sin":{"xt":[-0.371,-0.001,0.101,-0.471,-0.352,0.428,-0.43,-0.37,0.448,0.122,-0.131,0.011,0.163,-0.225,-0.362,0.288,0.17,0.012,0.317,0.049],"rt":[-0.878,-0.156,0.612,-0.376,-1.049,0.46,-0.581,-0.915,0.287,0.672,-0.618,0.045,0.754,-0.937,-0.753,0.958,0.908,0.179,0.925,0.209],"xv":[-0.467,-0.299,-0.154,-0.031,0.406,0.197,-0.161,-0.483,-0.34,0.496,-0.04,0.191,-0.445,-0.466,0.346,0.088,-0.191,-0.183,-0.411,-0.327],"rv":[-0.359,-0.897,-0.843,-0.187,0.682,0.839,-0.762,-0.251,-0.842,0.11,-0.131,0.972,-0.47,-0.276,1.001,0.682,-1.069,-0.801,-0.58,-0.933],"grid":[-0.5,-0.488,-0.475,-0.462,-0.45,-0.438,-0.425,-0.412,-0.4,-0.388,-0.375,-0.362,-0.35,-0.338,-0.325,-0.312,-0.3,-0.288,-0.275,-0.262,-0.25,-0.238,-0.225,-0.212,-0.2,-0.188,-0.175,-0.162,-0.15,-0.137,-0.125,-0.112,-0.1,-0.087,-0.075,-0.062,-0.05,-0.037,-0.025,-0.012,0.0,0.013,0.025,0.037,0.05,0.062,0.075,0.088,0.1,0.113,0.125,0.138,0.15,0.163,0.175,0.188,0.2,0.213,0.225,0.238,0.25,0.263,0.275,0.288,0.3,0.312,0.325,0.338,0.35,0.363,0.375,0.388,0.4,0.413,0.425,0.438,0.45,0.462,0.475,0.488,0.5],"f":[-0.141,-0.215,-0.287,-0.358,-0.427,-0.494,-0.558,-0.618,-0.675,-0.729,-0.778,-0.823,-0.863,-0.899,-0.929,-0.954,-0.974,-0.988,-0.997,-1.0,-0.997,-0.989,-0.976,-0.957,-0.932,-0.902,-0.867,-0.828,-0.783,-0.735,-0.682,-0.625,-0.565,-0.501,-0.435,-0.366,-0.296,-0.223,-0.149,-0.075,0.0,0.075,0.149,0.223,0.296,0.366,0.435,0.501,0.565,0.625,0.682,0.735,0.783,0.828,0.867,0.902,0.932,0.957,0.976,0.989,0.997,1.0,0.997,0.988,0.974,0.954,0.929,0.899,0.863,0.823,0.778,0.729,0.675,0.618,0.558,0.494,0.427,0.358,0.287,0.215,0.141],"fits":{"100":[-0.728,-0.724,-0.719,-0.714,-0.709,-0.703,-0.696,-0.689,-0.681,-0.672,-0.663,-0.652,-0.641,-0.629,-0.616,-0.602,-0.586,-0.57,-0.552,-0.533,-0.512,-0.49,-0.466,-0.441,-0.414,-0.386,-0.356,-0.324,-0.291,-0.256,-0.219,-0.181,-0.142,-0.101,-0.059,-0.017,0.027,0.072,0.117,0.162,0.207,0.252,0.297,0.342,0.386,0.429,0.471,0.512,0.551,0.589,0.626,0.661,0.695,0.727,0.757,0.786,0.813,0.838,0.862,0.884,0.905,0.924,0.942,0.959,0.975,0.989,1.002,1.014,1.026,1.036,1.045,1.054,1.062,1.069,1.076,1.082,1.087,1.093,1.097,1.101,1.105],"200":[-0.986,-0.988,-0.989,-0.99,-0.991,-0.991,-0.991,-0.991,-0.991,-0.99,-0.989,-0.988,-0.986,-0.983,-0.979,-0.975,-0.969,-0.963,-0.956,-0.947,-0.936,-0.925,-0.911,-0.895,-0.878,-0.858,-0.835,-0.81,-0.783,-0.752,-0.719,-0.683,-0.644,-0.602,-0.558,-0.511,-0.462,-0.41,-0.358,-0.304,-0.25,-0.196,-0.142,-0.089,-0.038,0.012,0.06,0.105,0.147,0.187,0.223,0.257,0.287,0.314,0.338,0.36,0.378,0.394,0.408,0.419,0.429,0.436,0.442,0.446,0.449,0.45,0.45,0.449,0.447,0.444,0.44,0.436,0.431,0.425,0.419,0.413,0.406,0.398,0.39,0.382,0.374],"300":[-0.759,-0.764,-0.769,-0.773,-0.778,-0.783,-0.788,-0.793,-0.798,-0.803,-0.808,-0.813,-0.817,-0.821,-0.825,-0.828,-0.83,-0.832,-0.832,-0.832,-0.83,-0.826,-0.821,-0.813,-0.803,-0.79,-0.774,-0.755,-0.731,-0.703,-0.67,-0.632,-0.589,-0.54,-0.485,-0.425,-0.359,-0.288,-0.212,-0.132,-0.048,0.037,0.124,0.21,0.295,0.378,0.456,0.531,0.599,0.662,0.717,0.766,0.807,0.842,0.869,0.89,0.904,0.913,0.916,0.914,0.907,0.896,0.881,0.862,0.841,0.817,0.791,0.762,0.732,0.7,0.667,0.633,0.599,0.563,0.527,0.49,0.453,0.416,0.379,0.341,0.304]},"curve":[[0.575,0.724],[0.838,1.094],[0.444,0.511],[0.77,0.578],[0.551,0.721],[0.309,0.37],[0.261,0.335],[0.205,0.218],[0.274,0.378],[0.149,0.197],[0.305,0.331],[0.222,0.262],[0.202,0.253],[0.209,0.307],[0.249,0.351],[0.162,0.255],[0.113,0.192],[0.231,0.271],[0.212,0.252],[0.162,0.224],[0.142,0.214],[0.114,0.197],[0.21,0.311],[0.163,0.259],[0.111,0.19],[0.166,0.221],[0.211,0.312],[0.126,0.199],[0.284,0.328],[0.151,0.229],[0.182,0.277],[0.112,0.195],[0.117,0.214],[0.161,0.263],[0.275,0.342],[0.182,0.283],[0.199,0.299],[0.099,0.196],[0.259,0.347],[0.274,0.345],[0.106,0.194],[0.109,0.197],[0.253,0.317],[0.096,0.183],[0.094,0.175],[0.159,0.244],[0.169,0.253],[0.129,0.214],[0.095,0.177],[0.093,0.177],[0.188,0.255],[0.114,0.202],[0.12,0.203],[0.095,0.186],[0.089,0.18],[0.096,0.184],[0.131,0.2],[0.089,0.176],[0.114,0.198],[0.11,0.192],[0.096,0.186],[0.09,0.17],[0.097,0.181],[0.084,0.167],[0.195,0.264],[0.086,0.168],[0.086,0.165],[0.097,0.179],[0.179,0.239],[0.149,0.225],[0.116,0.192],[0.106,0.183],[0.093,0.175],[0.279,0.339],[0.114,0.189],[0.12,0.196],[0.111,0.185],[0.133,0.202],[0.144,0.206],[0.317,0.373],[0.163,0.243],[0.198,0.27],[0.077,0.157],[0.104,0.176],[0.09,0.164],[0.1,0.181],[0.077,0.163],[0.088,0.167],[0.119,0.19],[0.096,0.166],[0.156,0.219],[0.122,0.19],[0.077,0.157],[0.179,0.235],[0.075,0.145],[0.075,0.15],[0.098,0.171],[0.094,0.164],[0.076,0.15],[0.103,0.164],[0.113,0.173],[0.107,0.169],[0.082,0.152],[0.087,0.161],[0.083,0.151],[0.092,0.159],[0.123,0.186],[0.106,0.171],[0.103,0.172],[0.095,0.163],[0.083,0.158],[0.296,0.361],[0.081,0.147],[0.085,0.15],[0.156,0.208],[0.074,0.138],[0.087,0.152],[0.137,0.193],[0.068,0.133],[0.11,0.167],[0.111,0.17],[0.069,0.145],[0.104,0.162],[0.067,0.142],[0.15,0.221],[0.076,0.159],[0.101,0.16],[0.193,0.237],[0.068,0.138],[0.153,0.206],[0.108,0.161],[0.065,0.127],[0.077,0.145],[0.081,0.142],[0.076,0.151],[0.132,0.189],[0.063,0.125],[0.091,0.145],[0.067,0.125],[0.078,0.135],[0.066,0.129],[0.145,0.207],[0.093,0.166],[0.069,0.139],[0.109,0.179],[0.07,0.15],[0.101,0.15],[0.066,0.125],[0.089,0.144],[0.137,0.184],[0.061,0.124],[0.157,0.215],[0.083,0.137],[0.226,0.276],[0.071,0.128],[0.06,0.118],[0.066,0.137],[0.059,0.119],[0.063,0.117],[0.062,0.132],[0.068,0.136],[0.066,0.118],[0.062,0.12],[0.083,0.13],[0.08,0.136],[0.102,0.145],[0.082,0.129],[0.064,0.119],[0.059,0.109],[0.069,0.119],[0.079,0.125],[0.086,0.134],[0.055,0.113],[0.064,0.122],[0.079,0.145],[0.062,0.117],[0.216,0.275],[0.071,0.121],[0.069,0.116],[0.053,0.106],[0.087,0.129],[0.066,0.115],[0.068,0.115],[0.062,0.109],[0.066,0.114],[0.059,0.119],[0.125,0.186],[0.074,0.133],[0.05,0.107],[0.065,0.122],[0.12,0.175],[0.093,0.126],[0.094,0.127],[0.096,0.146],[0.219,0.257],[0.048,0.096],[0.151,0.168],[0.09,0.122],[0.057,0.098],[0.118,0.172],[0.094,0.125],[0.057,0.096],[0.045,0.091],[0.052,0.099],[0.043,0.093],[0.05,0.091],[0.096,0.122],[0.161,0.213],[0.056,0.099],[0.054,0.088],[0.08,0.105],[0.18,0.235],[0.054,0.101],[0.049,0.082],[0.037,0.085],[0.078,0.146],[0.043,0.096],[0.038,0.091],[0.046,0.085],[0.038,0.082],[0.038,0.086],[0.035,0.079],[0.036,0.079],[0.035,0.078],[0.075,0.122],[0.072,0.119],[0.038,0.069],[0.144,0.195],[0.064,0.084],[0.045,0.089],[0.033,0.076],[0.038,0.089],[0.037,0.066],[0.101,0.15],[0.028,0.068],[0.028,0.067],[0.031,0.075],[0.032,0.061],[0.047,0.096],[0.105,0.157],[0.032,0.073],[0.095,0.149],[0.057,0.074],[0.028,0.059],[0.049,0.067],[0.098,0.094],[0.031,0.069],[0.032,0.077],[0.036,0.081],[0.035,0.062],[0.037,0.083],[0.046,0.062],[0.03,0.08],[0.026,0.074],[0.033,0.064],[0.04,0.057],[0.077,0.077],[0.027,0.063],[0.024,0.066],[0.047,0.067],[0.023,0.06],[0.052,0.062],[0.112,0.096],[0.024,0.053],[0.042,0.076],[0.026,0.069],[0.065,0.069],[0.067,0.129],[0.024,0.061],[0.026,0.066],[0.024,0.068],[0.023,0.066],[0.024,0.063],[0.021,0.054],[0.022,0.065],[0.025,0.061],[0.046,0.094],[0.023,0.067],[0.022,0.065],[0.039,0.054],[0.023,0.048],[0.028,0.047],[0.028,0.048],[0.024,0.066],[0.032,0.079],[0.029,0.051],[0.025,0.056],[0.029,0.068],[0.025,0.061],[0.037,0.052],[0.02,0.057],[0.042,0.051],[0.068,0.122],[0.026,0.07],[0.024,0.062],[0.038,0.094],[0.027,0.072],[0.055,0.105],[0.028,0.074],[0.02,0.056]],"W":[[-0.37,11.787],[-1.424,3.833]],"V":[[-0.647,3.1,-3.441]],"hid":[[0.002,0.002,0.003,0.003,0.003,0.004,0.005,0.005,0.006,0.007,0.008,0.01,0.011,0.013,0.015,0.017,0.02,0.023,0.026,0.03,0.035,0.04,0.046,0.053,0.061,0.07,0.081,0.092,0.105,0.12,0.137,0.155,0.175,0.198,0.222,0.249,0.277,0.307,0.34,0.374,0.409,0.445,0.481,0.518,0.555,0.591,0.626,0.66,0.692,0.722,0.751,0.777,0.802,0.824,0.845,0.863,0.879,0.894,0.907,0.919,0.929,0.938,0.946,0.953,0.96,0.965,0.97,0.974,0.977,0.98,0.983,0.985,0.987,0.989,0.99,0.992,0.993,0.994,0.995,0.995,0.996],[0.034,0.036,0.038,0.039,0.041,0.043,0.045,0.047,0.049,0.052,0.054,0.057,0.059,0.062,0.065,0.068,0.071,0.074,0.077,0.081,0.085,0.088,0.092,0.096,0.101,0.105,0.11,0.114,0.119,0.124,0.13,0.135,0.141,0.147,0.153,0.159,0.166,0.173,0.179,0.187,0.194,0.202,0.209,0.217,0.226,0.234,0.243,0.252,0.261,0.27,0.28,0.29,0.3,0.31,0.32,0.331,0.341,0.352,0.363,0.374,0.386,0.397,0.409,0.42,0.432,0.444,0.456,0.467,0.479,0.491,0.503,0.515,0.527,0.539,0.551,0.563,0.575,0.586,0.598,0.609,0.621]],"contrib":[[0.006,0.007,0.008,0.009,0.011,0.012,0.014,0.016,0.019,0.022,0.026,0.03,0.034,0.04,0.046,0.053,0.061,0.071,0.082,0.094,0.109,0.125,0.144,0.166,0.19,0.218,0.25,0.286,0.327,0.373,0.424,0.481,0.543,0.613,0.688,0.77,0.859,0.953,1.053,1.158,1.267,1.378,1.492,1.606,1.719,1.831,1.94,2.045,2.145,2.239,2.328,2.41,2.486,2.555,2.618,2.675,2.726,2.772,2.813,2.849,2.881,2.909,2.934,2.955,2.974,2.991,3.005,3.018,3.029,3.038,3.047,3.054,3.06,3.066,3.07,3.074,3.078,3.081,3.083,3.086,3.088],[-0.118,-0.123,-0.129,-0.135,-0.142,-0.148,-0.155,-0.162,-0.17,-0.178,-0.186,-0.195,-0.204,-0.213,-0.223,-0.233,-0.244,-0.255,-0.266,-0.278,-0.291,-0.304,-0.317,-0.331,-0.346,-0.361,-0.377,-0.393,-0.41,-0.428,-0.446,-0.465,-0.485,-0.505,-0.526,-0.548,-0.57,-0.594,-0.617,-0.642,-0.668,-0.694,-0.721,-0.748,-0.777,-0.806,-0.836,-0.867,-0.898,-0.93,-0.963,-0.997,-1.031,-1.066,-1.101,-1.138,-1.174,-1.212,-1.25,-1.288,-1.327,-1.366,-1.406,-1.446,-1.486,-1.527,-1.567,-1.608,-1.649,-1.691,-1.732,-1.773,-1.814,-1.855,-1.896,-1.937,-1.977,-2.017,-2.057,-2.097,-2.136]],"v0":-0.6474285447030166,"lin":[[-6.263,-6.116,-5.968,-5.821,-5.674,-5.526,-5.379,-5.232,-5.084,-4.937,-4.79,-4.642,-4.495,-4.348,-4.2,-4.053,-3.906,-3.758,-3.611,-3.464,-3.316,-3.169,-3.022,-2.874,-2.727,-2.58,-2.433,-2.285,-2.138,-1.991,-1.843,-1.696,-1.549,-1.401,-1.254,-1.107,-0.959,-0.812,-0.665,-0.517,-0.37,-0.223,-0.075,0.072,0.219,0.367,0.514,0.661,0.809,0.956,1.103,1.251,1.398,1.545,1.693,1.84,1.987,2.135,2.282,2.429,2.577,2.724,2.871,3.019,3.166,3.313,3.461,3.608,3.755,3.903,4.05,4.197,4.345,4.492,4.639,4.787,4.934,5.081,5.229,5.376,5.523],[-3.341,-3.293,-3.245,-3.197,-3.149,-3.101,-3.053,-3.005,-2.957,-2.91,-2.862,-2.814,-2.766,-2.718,-2.67,-2.622,-2.574,-2.526,-2.478,-2.43,-2.382,-2.335,-2.287,-2.239,-2.191,-2.143,-2.095,-2.047,-1.999,-1.951,-1.903,-1.855,-1.807,-1.76,-1.712,-1.664,-1.616,-1.568,-1.52,-1.472,-1.424,-1.376,-1.328,-1.28,-1.232,-1.185,-1.137,-1.089,-1.041,-0.993,-0.945,-0.897,-0.849,-0.801,-0.753,-0.705,-0.658,-0.61,-0.562,-0.514,-0.466,-0.418,-0.37,-0.322,-0.274,-0.226,-0.178,-0.13,-0.083,-0.035,0.013,0.061,0.109,0.157,0.205,0.253,0.301,0.349,0.397,0.445,0.492]],"out":[-0.759,-0.764,-0.769,-0.773,-0.778,-0.783,-0.788,-0.793,-0.798,-0.803,-0.808,-0.813,-0.817,-0.821,-0.825,-0.828,-0.83,-0.832,-0.832,-0.832,-0.83,-0.826,-0.821,-0.813,-0.803,-0.79,-0.774,-0.755,-0.731,-0.703,-0.67,-0.632,-0.589,-0.54,-0.485,-0.425,-0.359,-0.288,-0.212,-0.132,-0.048,0.037,0.124,0.21,0.295,0.378,0.456,0.531,0.599,0.662,0.717,0.766,0.807,0.842,0.869,0.89,0.904,0.913,0.916,0.914,0.907,0.896,0.881,0.862,0.841,0.817,0.791,0.762,0.732,0.7,0.667,0.633,0.599,0.563,0.527,0.49,0.453,0.416,0.379,0.341,0.304]},"worked":{"z":0.622,"y":0.598,"err":0.402,"dv":0.25,"dw":0.076}};

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The structure', fam: 'se' },
    { id: 'S2', name: 'What it can represent', fam: 'em' },
    { id: 'S3', name: 'Backpropagation', fam: 'ac' },
    { id: 'S4', name: 'A curve, learned', fam: 'em' },
    { id: 'S5', name: 'Classes and labels', fam: 'se' },
    { id: 'S6', name: 'In practice', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // a unit: a circle with a label inside
  const node = (x, y, r, c, l, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}"/>` +
    (l != null ? t(x, y + (o.ls || 18) * 0.36, l, { a: 'middle', s: o.ls || 18, c: o.lc || c, w: 700, m: o.lm }) : '');
  // a connection from (x1, y1) to (x2, y2) stopping short of two circles of radius r1, r2; o.l a weight label
  const wire = (x1, y1, x2, y2, r1, r2, c = 'd', o = {}) => {
    const a = Math.atan2(y2 - y1, x2 - x1), sx = x1 + r1 * Math.cos(a), sy = y1 + r1 * Math.sin(a), ex = x2 - r2 * Math.cos(a), ey = y2 - r2 * Math.sin(a);
    const lf = o.lf != null ? o.lf : 0.45, lx = sx + (ex - sx) * lf, ly = sy + (ey - sy) * lf;
    return arr(sx, sy, ex, ey, c, { sw: o.sw || 2, h: 9 }) + (o.l != null ? t(lx + (o.lo ? o.lo[0] : 0), ly + (o.lo ? o.lo[1] : -8), o.l, { a: 'middle', s: o.ls || 15, c: o.lc || 'a', w: 700, m: 1 }) : '');
  };
  // a small step or sigmoid glyph inside a unit
  const glyph = (x, y, k = 'step', c = 'c') => k === 'step'
    ? `<polyline points="${x - 12},${y + 7} ${x},${y + 7} ${x},${y - 7} ${x + 12},${y - 7}" fill="none" stroke="${col(c)}" stroke-width="2.5"/>`
    : pl(samp(u => [x + u * 13, y - 8 * Math.tanh(u * 2.2)], -1, 1, 20), c, { sw: 2.5 });
  // the line w0 + w1 x + w2 y = 0 clipped to the box [x0, x1] × [y0, y1]
  const lineW = (M, w, x0, x1, y0, y1, c = 'g', o = {}) => {
    const pts = [];
    if (Math.abs(w[2]) > 1e-9) for (const x of [x0, x1]) { const y = -(w[0] + w[1] * x) / w[2]; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) pts.push([x, y]); }
    if (Math.abs(w[1]) > 1e-9) for (const y of [y0, y1]) { const x = -(w[0] + w[2] * y) / w[1]; if (x > x0 && x < x1) pts.push([x, y]); }
    if (pts.length < 2) return '';
    return line(...M(...pts[0]), ...M(...pts[1]), c, { sw: o.sw || 3, dash: o.dash, op: o.op });
  };
  // the part of the box [x0, x1] × [y0, y1] where w0 + w1 x + w2 y > 0, as a polygon of math points
  const halfBox = (w, x0, x1, y0, y1) => {
    const poly = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], f = p => w[0] + w[1] * p[0] + w[2] * p[1], out = [];
    poly.forEach((p, i) => { const q = poly[(i + 1) % 4], fp = f(p), fq = f(q);
      if (fp > 0) out.push(p);
      if ((fp > 0) !== (fq > 0)) { const u = fp / (fp - fq); out.push([p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]); } });
    return out;
  };
  const P2 = DATA;
  const XO = P2.xor, S = P2.sin;
  // a frame with separate x and y scales
  const plane2 = (ox, oy, ux, uy) => { const M = (x, y) => [Math.round((ox + x * ux) * 10) / 10, Math.round((oy - y * uy) * 10) / 10]; M.u = ux; M.ox = ox; M.oy = oy; return M; };
  // a sampled function: xs and ys arrays
  const fx = (M, xs, ys, c, o = {}) => curve(M, xs.map((x, i) => [x, ys[i]]), c, o);
  const sg = a => 1 / (1 + Math.exp(-a));
  const sq = (x, y, c, o = {}) => box(x, y, o.w || 30, o.h || 30, c, { rx: 5, fo: o.fo != null ? o.fo : 0.16, sw: 1.6 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Exclusive or, in two layers', b: '2.1',
    tech: 'Two blue inputs x₁, x₂ on the left, two violet hidden units z₁, z₂ in the middle, one violet output y on the right; gold weights: x₁→z₁ +1, x₂→z₁ −1, x₁→z₂ −1, x₂→z₂ +1, z₁→y +1, z₂→y +1; "bias −0.5" by each unit; caption "each unit: 1 if its sum > 0, else 0". Right: table with columns x₁ x₂ | z₁ z₂ | y; only x₁ x₂ shown. Step 1: the z columns (00, 01, 10, 00). Step 2: the y column (0 1 1 0; ones green). Step 3: "two lines, then an OR".',
    mo: ['The network: two hidden units and an output.', 'The hidden values for the four inputs.', 'The output: all four right.', 'Two lines, then an OR.'],
    vo: "Here's the problem a single perceptron can't solve, exclusive or, solved with three of them. The two units in the middle each draw a line. The top one fires when x one is on and x two is off. The bottom one fires the other way round. {s1} Run the four inputs through. For zero, zero, and for one, one, neither middle unit fires. For the other two, exactly one does. {s2} The output unit is just an OR of the middle two, and it gets all four rows right. {s3} Two lines, then an OR. The wiring is easy. The hard part is learning weights like these from examples.",
    why: 'Opens with the answer to the problem one perceptron could not solve, and poses the real question: how to learn the weights.',
    svg: () => {
      let s = hd('Exclusive or, in two layers');
      s += wire(110, 170, 360, 170, 30, 34, 'd', { l: '+1', lf: 0.5 }) + wire(110, 370, 360, 170, 30, 34, 'd', { l: '−1', lf: 0.22, lo: [-16, -2] }) +
        wire(110, 170, 360, 370, 30, 34, 'd', { l: '−1', lf: 0.22, lo: [-16, 20] }) + wire(110, 370, 360, 370, 30, 34, 'd', { l: '+1', lf: 0.5, lo: [0, 24] });
      s += wire(360, 170, 590, 270, 34, 38, 'd', { l: '+1' }) + wire(360, 370, 590, 270, 34, 38, 'd', { l: '+1', lo: [0, 26] });
      s += node(110, 170, 30, 'b', 'x_1') + node(110, 370, 30, 'b', 'x_2') + node(360, 170, 34, 'v', 'z_1') + node(360, 370, 34, 'v', 'z_2') + node(590, 270, 38, 'v', 'y', { ls: 22 });
      s += t(360, 120, 'bias −0.5', { a: 'middle', s: 14, c: 'a' }) + t(360, 432, 'bias −0.5', { a: 'middle', s: 14, c: 'a' }) + t(590, 212, 'bias −0.5', { a: 'middle', s: 14, c: 'a' }) +
        cap(360, 470, 'each unit: 1 if its sum > 0, else 0', { a: 'middle' });
      const T = [[0, 0, 0, 0, 0], [0, 1, 0, 1, 1], [1, 0, 1, 0, 1], [1, 1, 0, 0, 0]], hx = [700, 744, 808, 852, 920];
      s += ['x_1', 'x_2', 'z_1', 'z_2', 'y'].map((l, i) => t(hx[i] + 20, 120, l, { a: 'middle', s: 15, c: i < 2 ? 'b' : i < 4 ? 'v' : 'g' })).join('');
      s += T.map((r, k) => cells(700, 135 + k * 50, r.slice(0, 2), { w: 40, c: 'b' })).join('');
      s += frag(1, T.map((r, k) => cells(808, 135 + k * 50, r.slice(2, 4), { w: 40, c: 'v' })).join(''));
      s += frag(2, T.map((r, k) => cells(920, 135 + k * 50, [r[4]], { w: 40, c: r[4] ? 'g' : 'p' })).join(''));
      return s + frag(3, t(500, 525, 'two lines, then an OR', { a: 'middle', s: 22, c: 'i', w: 700 }));
    } });

  add({ s: 0, ti: 'Title: Errors Flow Backward', b: '2.2',
    tech: 'Title "Errors Flow Backward", subtitle "The multilayer perceptron, and how to train it". Step 1: four numbered stops joined by arrows: 1 the structure · 2 what it can represent · 3 backpropagation · 4 classes and labels.',
    mo: ['Errors Flow Backward.', 'Four stops.'],
    vo: "Errors Flow Backward. {s1} We'll look at the shape of a network with a hidden layer, and why that layer has to be nonlinear. Then what such a network can represent. Then backpropagation, the way to train it, worked through with numbers and on a real curve. And finally, the same network for classes and labels.",
    why: 'Road map.',
    svg: () => t(500, 160, 'Errors Flow Backward', { a: 'middle', s: 58, w: 800 }) + t(500, 210, 'The multilayer perceptron, and how to train it', { a: 'middle', s: 22, c: 'd' }) +
      frag(1, [['the structure', 'v'], ['what it can represent', 'c'], ['backpropagation', 'r'], ['classes and labels', 'g']].map(([l, c], i) => {
        const x = 140 + i * 240;
        return node(x, 330, 26, c, String(i + 1), { ls: 22 }) + t(x, 392, l, { a: 'middle', s: 16, c: 'i', w: 600 }) + (i < 3 ? arr(x + 32, 330, x + 206, 330, 'k', { sw: 2 }) : '');
      }).join('')) });

  /* ============ S1 · The structure ============ */
  add({ s: 1, ti: 'The multilayer perceptron', b: '2.3',
    tech: 'Layer labels "inputs · hidden units · outputs" at the top. Left column: slate +1, blue x₁, x_j, x_d. Middle: slate +1 (z₀), violet z₁, z_h, z_H. Right: violet y₁, y_i, y_K. Thin wires: every input to every hidden unit except z₀; every hidden unit to every output. Step 1: first-layer wires turn gold, "W" below them; cyan z_h = sigmoid(w_hᵀx) at bottom left. Step 2: second-layer wires gold, "V"; violet y_i = Σ_h v_ih z_h + v_i0 at bottom right. Step 3: card at right "two layers of weights": W into the hidden units · V into the outputs · the inputs only pass values on.',
    mo: ['Inputs, hidden units, outputs.', 'The hidden units.', 'The outputs.', 'Two layers.'],
    vo: "Here's the general shape. On the left, the inputs, x one to x d, plus the constant plus one. In the middle, the hidden units. On the right, the outputs. {s1} Each hidden unit, z h, is a perceptron with a sigmoid: it takes a weighted sum of the inputs, with its own weight vector w h, and squashes it. {s2} The outputs are perceptrons too, but their inputs are the hidden values. Output y i is the sum over h of v i h times z h, plus a bias, and the hidden layer has its own constant unit for that. {s3} The inputs only pass values on, so this counts as two layers: the first-layer weights W, and the second-layer weights V. Nobody tells the middle units what to output, which is why they're called hidden.",
    why: 'Names every symbol the update rules will use.',
    svg: () => {
      const IX = 130, HX = 430, OX = 700, ys = [140, 235, 330, 425], oy = [190, 285, 380];
      let s = hd('The multilayer perceptron') + [['inputs', IX], ['hidden units', HX], ['outputs', OX]].map(([l, x]) => t(x, 102, l, { a: 'middle', s: 15, c: 'd', w: 600 })).join('');
      const w1 = c => ys.map(a => ys.slice(1).map(b => line(IX + 22, a, HX - 22, b, c, { sw: c === 'k' ? 1.4 : 1.6, op: c === 'k' ? 1 : 0.75 })).join('')).join('');
      const w2 = c => ys.map(a => oy.map(b => line(HX + 22, a, OX - 22, b, c, { sw: c === 'k' ? 1.4 : 1.6, op: c === 'k' ? 1 : 0.75 })).join('')).join('');
      s += w1('k') + w2('k') + frag(1, w1('a') + t(280, 480, 'W', { a: 'middle', s: 22, c: 'a', w: 800 })) + frag(2, w2('a') + t(565, 480, 'V', { a: 'middle', s: 22, c: 'a', w: 800 }));
      s += ['+1', 'x_1', 'x_j', 'x_d'].map((l, i) => node(IX, ys[i], 22, i ? 'b' : 's', l, { ls: 14 })).join('');
      s += ['+1', 'z_1', 'z_h', 'z_H'].map((l, i) => node(HX, ys[i], 22, i ? 'v' : 's', l, { ls: 14 })).join('');
      s += ['y_1', 'y_i', 'y_K'].map((l, i) => node(OX, oy[i], 22, 'v', l, { ls: 14 })).join('');
      s += frag(1, fm(40, 530, 'z_h = sigmoid(w_hᵀx)', { s: 19, c: 'c' })) + frag(2, fm(440, 530, 'y_i = Σ_h v_ih z_h + v_i0', { s: 19, c: 'v' }));
      return s + frag(3, card(765, 200, 215, 130, 'two layers of weights', ['W: into the hidden units', 'V: into the outputs', 'inputs only pass values on'], 'g', { sans: 1, bs: 14, lh: 24 }));
    } });

  add({ s: 1, ti: 'Why the middle must bend', b: '2.4',
    tech: 'Left: "if the hidden units were linear:" then mono z = Wx and y = Vz = V(Wx) = (VW)x. Step 1: rose "VW is one matrix: a linear model again". Step 2: right, two small plots: cyan sigmoid(a) from 0 to 1 with a dashed line at 1, labelled "sigmoid(a) = 1 / (1 + exp(−a))"; cyan tanh(a) from −1 to 1, labelled "tanh(a)". Step 3: green "a nonlinear middle can bend the boundary", caption "sigmoid or tanh; other choices exist too".',
    mo: ['Linear hidden units.', 'They collapse to one matrix.', 'Sigmoid and tanh.', 'Nonlinear, so it can bend.'],
    vo: "Why do the hidden units need the sigmoid? Suppose they didn't have it. Then the hidden values are W times x, and the outputs are V times that. {s1} But V times W x is just the matrix V W, times x. One matrix: a linear model, exactly what we had with no hidden layer at all. {s2} The sigmoid is a smooth version of the threshold: near zero for large negative sums, near one for large positive ones, and differentiable everywhere, which training will need. The hyperbolic tangent, running from minus one to one, works just as well. {s3} With a nonlinear hidden layer, the network can bend its decision boundary, which is exactly what exclusive or needed.",
    why: 'The reason for the nonlinearity, before the pause asks the viewer to apply it.',
    svg: () => {
      let s = hd('Why the middle must bend') + t(40, 120, 'if the hidden units were linear:', { s: 19, w: 600 }) + fm(60, 170, 'z = Wx', { s: 20 }) + fm(60, 215, 'y = Vz = V(Wx) = (VW)x', { s: 20 });
      s += frag(1, t(60, 265, 'VW is one matrix: a linear model again', { s: 18, c: 'r', w: 700 }));
      const M1 = plane2(770, 250, 85, 120), M2 = plane2(770, 430, 85, 58), xs = Array.from({ length: 61 }, (_, i) => -2.5 + i * 5 / 60);
      s += frag(2, grid(M1, -2.5, 2.5, 0, 1.08, { nogrid: 1 }) + line(...M1(-2.5, 1), ...M1(2.5, 1), 'd', { dash: 1, sw: 1 }) + fx(M1, xs, xs.map(a => sg(2.2 * a)), 'c', { sw: 3 }) +
        cap(770, 285, 'sigmoid(a) = 1 / (1 + exp(−a))', { a: 'middle' }) + t(M1(2.5, 1)[0] + 8, M1(2.5, 1)[1] + 5, '1', { s: 13, c: 'd' }) +
        grid(M2, -2.5, 2.5, -1.08, 1.08, { nogrid: 1 }) + fx(M2, xs, xs.map(a => Math.tanh(1.6 * a)), 'c', { sw: 3 }) + cap(770, 518, 'tanh(a), from −1 to 1', { a: 'middle' }));
      return s + frag(3, t(60, 380, 'a nonlinear middle can bend the boundary', { s: 19, c: 'g', w: 700 }) + cap(60, 410, 'sigmoid or tanh; other choices exist too'));
    } });

  add({ s: 1, ti: 'Pause: without the sigmoids', b: '2.5',
    tech: 'Gold card: "Remove the sigmoids from the hidden layer. How many layers is the network, really?" Ring top right. Below: a small network (3 inputs, 2 plain hidden units, 2 outputs). Step 1: an equals sign and the same network with the middle removed: inputs wired straight to outputs; green "one: y = (VW)x, a single matrix"; caption "a narrow middle can only limit that matrix". ' + PAUSE,
    mo: ['The question.', 'One layer.'],
    vo: "Your turn. Take the sigmoids out of the hidden layer, so every hidden unit just passes its weighted sum on. However many hidden units there are, how many layers does this network really have? <gap 4> {s1} One. The whole thing is V W, a single matrix from inputs to outputs. And if the middle is narrower than the inputs or the outputs, it can only limit what that matrix can be. A hidden layer earns its keep only through its nonlinearity.",
    why: 'Pause 1: the collapse of linear layers, in the viewer\'s own words.',
    svg: () => {
      let s = hd('Your turn') + pz() + box(60, 90, 800, 96, 'a', { fo: 0.07 }) + t(84, 130, 'Remove the sigmoids from the hidden layer.', { s: 21, w: 700 }) + t(84, 166, 'How many layers is the network, really?', { s: 21, w: 700 });
      const iy = [250, 330, 410], hy = [290, 370], oy = [290, 370];
      iy.forEach(a => hy.forEach(b => { s += line(142, a, 278, b, 'k', { sw: 1.4 }); }));
      hy.forEach(a => oy.forEach(b => { s += line(322, a, 458, b, 'k', { sw: 1.4 }); }));
      s += iy.map(y => node(120, y, 20, 'b', null)).join('') + hy.map(y => node(300, y, 22, 'v', 'Σ', { ls: 16 })).join('') + oy.map(y => node(480, y, 20, 'v', null)).join('');
      s += cap(300, 450, 'no sigmoid: each passes its sum on', { a: 'middle' });
      let r = '';
      iy.forEach(a => oy.forEach(b => { r += line(682, a, 818, b, 'a', { sw: 1.6, op: 0.8 }); }));
      r += iy.map(y => node(660, y, 20, 'b', null)).join('') + oy.map(y => node(840, y, 20, 'v', null)).join('');
      return s + frag(1, t(570, 342, '=', { a: 'middle', s: 40, c: 'i', w: 700 }) + r + t(750, 466, 'one: y = (VW)x, a single matrix', { a: 'middle', s: 18, c: 'g', w: 700 }) + cap(750, 494, 'a narrow middle can only limit that matrix', { a: 'middle' }));
    } });

  add({ s: 1, ti: 'A space where a line is enough', b: '2.6',
    tech: 'Two unit squares. Left, "inputs (x₁, x₂)": green filled points at (0,1) and (1,0), open points at (0,0) and (1,1). Arrow between the squares labelled "hidden layer". Step 1: right square "hidden values (z₁, z₂)": green at (0,1) and (1,0); one open point at (0,0) labelled "(0,0) and (1,1)"; thin dashed arrows from each left point to its image. Step 2: gold line z₁ + z₂ = 0.5 separating them; green "now one line separates".',
    mo: ['The four inputs.', 'Where the hidden layer sends them.', 'One line now separates.'],
    vo: "Now watch the exclusive-or network move the points. On the left, the four inputs. The hidden layer maps each one to a pair of hidden values. {s1} Zero, one goes to zero, one. One, zero goes to one, zero. And both zero, zero and one, one land on the same spot: zero, zero. {s2} In this new space, the classes are separable. One line, z one plus z two equals a half, does it. That's what the hidden layer is for: it maps the inputs into a space where a line is enough.",
    why: 'The geometric meaning of a hidden layer.',
    svg: () => {
      const L = plane(130, 420, 230), R = plane(630, 420, 230);
      const P = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
      const pt = (M, p, c) => c ? dot(M, p, 'g', { r: 10 }) : `<circle cx="${M(...p)[0]}" cy="${M(...p)[1]}" r="10" fill="#15171c" stroke="${col('p')}" stroke-width="2.5"/>`;
      let s = hd('A space where a line is enough') + grid(L, -0.15, 1.3, -0.15, 1.3, { nogrid: 1, xl: 'x₁', yl: 'x₂' }) + P.map(([a, b, c]) => pt(L, [a, b], c)).join('') + cap(L(0.5, 0)[0], 112, 'inputs', { a: 'middle', s: 16 });
      s += arr(430, 280, 560, 280, 'v', { sw: 3 }) + t(495, 266, 'hidden layer', { a: 'middle', s: 15, c: 'v', w: 600 });
      s += frag(1, grid(R, -0.15, 1.3, -0.15, 1.3, { nogrid: 1, xl: 'z₁', yl: 'z₂' }) + [[0, 1, 1], [1, 0, 1]].map(([a, b, c]) => pt(R, [a, b], c)).join('') + pt(R, [0, 0], 0) +
        cap(R(0, 0)[0] + 18, R(0, 0)[1] + 30, '(0,0) and (1,1)', { c: 'p' }) + cap(R(0.5, 0)[0], 112, 'hidden values', { a: 'middle', s: 16 }) +
        cap(R(0, 1)[0] + 18, R(0, 1)[1] - 14, '(0,1)') + cap(R(1, 0)[0] - 10, R(1, 0)[1] - 18, '(1,0)'));
      return s + frag(2, line(...R(-0.04, 0.54), ...R(0.62, -0.12), 'a', { sw: 3 }) + t(R(0.62, -0.12)[0] + 8, R(0.62, -0.12)[1] - 4, 'z₁ + z₂ = 0.5', { s: 15, c: 'a' }) + t(500, 530, 'now one line separates', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  /* ============ S2 · What it can represent ============ */
  add({ s: 2, ti: 'Every Boolean function', b: '2.7',
    tech: 'Left: exclusive-or truth table (x₁ x₂ r), the two true rows green. Mono line under it: XOR = (x₁ AND NOT x₂) OR (NOT x₁ AND x₂). Step 1: right, a small network: two violet AND units labelled "x₁ AND NOT x₂" and "NOT x₁ AND x₂", each with a dashed gold arrow from its true row, both wired to a green OR unit. Step 2: three cards: green "any Boolean function: one AND per true row, an OR on top" · gold "d inputs: up to 2ᵈ rows, so up to 2ᵈ hidden units" · rose "a lookup table: it memorises rows, it finds no structure".',
    mo: ['An OR of ANDs.', 'One hidden unit per true row.', 'Any Boolean function, at a price.'],
    vo: "How far does this go? Any Boolean function can be written as AND terms joined by an OR. Exclusive or is: x one and not x two, or not x one and x two. {s1} So build it that way. One hidden unit for each row of the table where the answer is one, each an AND that fires only on its own row, and an output unit that joins them with an OR. {s2} That works for any Boolean function. But with d inputs, the table has two to the d rows, so you might need two to the d hidden units. And a network like that is just a lookup table: it memorises rows, rather than finding any structure behind them.",
    why: 'Shows the representational power, and why it is not the point.',
    svg: () => {
      const T = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
      let s = hd('Every Boolean function') + ['x_1', 'x_2', 'r'].map((l, i) => t(86 + i * 56, 102, l, { a: 'middle', s: 15, c: 'd' })).join('') +
        T.map((r, i) => cells(60, 115 + i * 46, r, { w: 52, c: r[2] ? 'g' : 'p' })).join('') + fm(60, 330, 'XOR = (x_1 AND NOT x_2) OR (NOT x_1 AND x_2)', { s: 16 });
      s += frag(1, arr(232, 158, 430, 150, 'a', { sw: 2, dash: 1 }) + arr(232, 204, 430, 250, 'a', { sw: 2, dash: 1 }) +
        box(440, 128, 200, 44, 'v', { l: 'NOT x₁ AND x₂', ls: 15 }) + box(440, 228, 200, 44, 'v', { l: 'x₁ AND NOT x₂', ls: 15 }) +
        arr(642, 150, 740, 190, 'd', { sw: 2 }) + arr(642, 250, 740, 210, 'd', { sw: 2 }) + node(775, 200, 32, 'g', 'OR', { ls: 15 }));
      return s + frag(2, [['any Boolean function: one AND per true row, an OR on top', 'g'], ['d inputs: up to 2ᵈ rows, so up to 2ᵈ hidden units', 'a'], ['a lookup table: it memorises rows, it finds no structure', 'r']].map(([l, c], i) =>
        box(60, 370 + i * 58, 880, 46, c, { fo: 0.08 }) + t(80, 399 + i * 58, l, { s: 17, c, w: 600 })).join(''));
    } });

  add({ s: 2, ti: 'Every continuous function', b: '2.8',
    tech: 'Left plot: a smooth curve (dim) over x from 0 to 1. Step 1: one gold box under the curve between a and b, labelled "a < x < b: two thresholds, ANDed"; right text "in 2-D: four lines make a box". Step 2: six violet boxes, each at the curve\'s value at its centre: a staircase; right "add the boxes, each weighted by its height: a staircase". Step 3: green card "one hidden layer is enough" / "to approximate any continuous function (1989)"; three rose lines: approximate, not exact · enough units: how many? not said · will training find them? not said.',
    mo: ['A smooth function.', 'A box from two thresholds.', 'A staircase of boxes.', 'One hidden layer is enough, with caveats.'],
    vo: "What about continuous functions? Here's one way to see it. {s1} Two thresholds make a box: x above a, and x below b, joined by an AND. In two dimensions, four lines make a box, with a second hidden layer doing the ANDs. {s2} Give each box the function's value at its centre, add them all up, and you get a staircase. More, narrower boxes, and the staircase hugs the curve. {s3} Better still, it was proved in nineteen eighty nine that one hidden layer of sigmoids is enough to approximate any continuous function, as closely as you like. But notice what that says. Approximate, not exact. Enough hidden units, but not how many. And nothing about whether training will find the right weights.",
    why: 'Universal approximation, stated with its limits.',
    svg: () => {
      const f = x => 0.5 + 0.28 * Math.sin(2 * Math.PI * (x - 0.1)) + 0.08 * Math.sin(6 * Math.PI * x);
      const M = plane2(70, 440, 470, 300), xs = Array.from({ length: 101 }, (_, i) => i / 100);
      let s = hd('Every continuous function') + grid(M, 0, 1.03, 0, 1.03, { nogrid: 1, xl: 'x', yl: 'f' }) + fx(M, xs, xs.map(f), 'i', { sw: 2.5 });
      const bx = (k, c, fo) => { const a = k / 6, b = (k + 1) / 6, h = f((a + b) / 2), [x0, y0] = M(a, h), [x1] = M(b, 0); return box(x0, y0, x1 - x0, M(0, 0)[1] - y0, c, { rx: 2, fo, sw: 1.6 }); };
      s += frag(1, fragOut(2, bx(2, 'a', 0.25) + t(M(2.5 / 6, 0)[0], 470, 'a < x < b', { a: 'middle', s: 15, c: 'a', m: 1 })) + t(600, 150, 'one box: two thresholds, ANDed', { s: 18, c: 'a', w: 700 }) + cap(600, 178, 'in 2-D: four lines make a box'));
      s += frag(2, [0, 1, 2, 3, 4, 5].map(k => bx(k, 'v', 0.16)).join('') + t(600, 230, 'add the boxes, each weighted', { s: 18, c: 'v', w: 700 }) + t(600, 256, 'by its height: a staircase', { s: 18, c: 'v', w: 700 }));
      return s + frag(3, box(590, 300, 390, 70, 'g', { fo: 0.08 }) + t(608, 330, 'one hidden layer is enough', { s: 18, c: 'g', w: 700 }) + cap(608, 356, 'to approximate any continuous function (1989)') +
        ['approximate, not exact', 'enough units: how many? not said', 'will training find them? not said'].map((l, i) => t(608, 408 + i * 32, l, { s: 16, c: 'r', w: 600 })).join(''));
    } });

  /* ============ S3 · Backpropagation ============ */
  add({ s: 3, ti: 'Training the output layer', b: '2.9',
    tech: 'Left: slate +1 (z₀) and violet z₁, z_h, z_H in a column, gold wires labelled v₀, v₁, v_h, v_H into one violet output y. Right, mono: y = Σ_h v_h z_h + v₀ and E = 1/2 Σ_t (rᵗ − yᵗ)². Step 1: green box Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ, caption "a perceptron, with the hidden values as its inputs". Step 2: rose "but a hidden unit has no target: where does its error come from?"',
    mo: ['The output and its error.', 'The output update.', 'The hidden layer has no target.'],
    vo: "So how do we train it? Start at the end. The output is a weighted sum of the hidden values, and for regression the error is half the squared difference from the target, summed over the examples. {s1} From the output's point of view, the hidden values are just inputs. So it's a perceptron, and the update is the one we already know: delta v h is eta, times r minus y, times z h, summed over the examples. {s2} The hidden weights are the problem. There's no target for a hidden unit, so where does its error come from?",
    why: 'The easy half of backpropagation, then the question that motivates the rest.',
    svg: () => {
      const hy = [140, 230, 320, 410], lab = ['v_0', 'v_1', 'v_h', 'v_H'];
      let s = hd('Training the output layer');
      hy.forEach((y, i) => { s += wire(130, y, 400, 275, 22, 30, 'a', { l: lab[i], lf: 0.42, lo: [0, i < 2 ? -8 : 20] }); });
      s += ['+1', 'z_1', 'z_h', 'z_H'].map((l, i) => node(130, hy[i], 22, i ? 'v' : 's', l, { ls: 14 })).join('') + node(400, 275, 30, 'v', 'y', { ls: 20 });
      s += fm(500, 150, 'y = Σ_h v_h z_h + v_0', { s: 20 }) + fm(500, 200, 'E = 1/2 Σ_t (rᵗ − yᵗ)²', { s: 20 });
      s += frag(1, box(490, 240, 470, 62, 'g', { fo: 0.08 }) + fm(510, 280, 'Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ', { s: 21, c: 'g' }) + cap(500, 330, 'a perceptron, with the hidden values as its inputs'));
      return s + frag(2, t(500, 400, 'but a hidden unit has no target:', { s: 19, c: 'r', w: 700 }) + t(500, 430, 'where does its error come from?', { s: 19, c: 'r', w: 700 }));
    } });

  add({ s: 3, ti: 'The chain rule', b: '2.10',
    tech: 'A chain of four boxes left to right: gold w_hj → violet z_h → violet y → rose E, with arrows "changes". Steps 1–3 add three links, staircase below: rose ∂E/∂y = −(r − y) under the y→E arrow; violet ∂y/∂z_h = v_h under z_h→y; cyan ∂z_h/∂w_hj = z_h(1 − z_h) x_j under w_hj→z_h. Step 4: green box Δw_hj = η Σ_t (r − y) v_h z_h(1 − z_h) x_j, caption "multiply the links, step against the slope, sum over the examples".',
    mo: ['A weight, a hidden value, an output, an error.', 'Error against output.', 'Output against hidden value.', 'Hidden value against weight.', 'The hidden update.'],
    vo: "From the chain rule. A hidden weight, w h j, changes the hidden value z h, which changes the output y, which changes the error. {s1} The error's slope with respect to y is minus, r minus y. {s2} The output's slope with respect to z h is just v h, the weight on that hidden unit. {s3} And the hidden value's slope with respect to its weight is the sigmoid's slope, z h times one minus z h, times the input, x j. {s4} Multiply them, step against the slope, and the update is: eta, times r minus y, times v h, times z h, one minus z h, times x j, summed over the examples.",
    why: 'Derives the hidden update in three visible links.',
    svg: () => {
      const B = [['w_hj', 'a', 70], ['z_h', 'v', 320], ['y', 'v', 570], ['E', 'r', 800]];
      let s = hd('The chain rule') + B.map(([l, c, x]) => box(x, 120, 130, 56, c, { fo: 0.12 }) + t(x + 65, 156, l, { a: 'middle', s: 22, c, w: 700, m: 1 })).join('') +
        [200, 450, 700].map(x => arr(x + 4, 148, x + 116, 148, 'd', { sw: 2.5 })).join('');
      s += frag(1, fm(865, 245, '∂E/∂y = −(r − y)', { s: 17, c: 'r', a: 'end' }) + line(765, 185, 765, 225, 'r', { sw: 1.5, dash: 1 }));
      s += frag(2, fm(515, 290, '∂y/∂z_h = v_h', { s: 17, c: 'v', a: 'middle' }) + line(515, 185, 515, 270, 'v', { sw: 1.5, dash: 1 }));
      s += frag(3, fm(60, 335, '∂z_h/∂w_hj = z_h(1 − z_h) x_j', { s: 17, c: 'c' }) + line(260, 185, 260, 315, 'c', { sw: 1.5, dash: 1 }));
      return s + frag(4, box(90, 390, 820, 70, 'g', { fo: 0.08 }) + fm(500, 434, 'Δw_hj = η Σ_t (r − y) v_h z_h(1 − z_h) x_j', { s: 22, c: 'g', a: 'middle' }) +
        cap(500, 492, 'multiply the links, step against the slope, sum over the examples', { a: 'middle' }));
    } });

  add({ s: 3, ti: 'The error, flowing backward', b: '2.11',
    tech: 'Network: blue x_j (three inputs), violet z₁, z_h, z_H, one violet output y; thin forward wires. Rose "r − y" under y. Step 1: rose arrows backward from y to each hidden unit; label (r − y) v_h on the middle one; card right: "a share of the blame": v_h large: much of the error · v_h near 0: almost none. Step 2: rose "× z_h(1 − z_h)" under z_h and a rose arrow back to x_j labelled "× x_j"; green "backpropagation". Step 3: bottom line "compute every change from the current weights, then update them all".',
    mo: ['The output error.', 'Each hidden unit\'s share.', 'Back to the inputs.', 'Old weights first.'],
    vo: "Read that update as an error flowing backward. The output's error, r minus y, travels back along each connection, {s1} and hidden unit h receives r minus y, times v h: its share of the blame, weighted by how much say it has in the output. A unit with a big weight gets a lot of the blame. A unit with a weight near zero gets almost none. {s2} Then it's multiplied by the slope of that unit's sigmoid, and finally by the input on the weight. That backward pass is why the method is called backpropagation. {s3} One detail: compute all the changes using the current weights, and only then update. Change v first, and the hidden updates would use the wrong values.",
    why: 'Turns the formula into the picture that names the algorithm.',
    svg: () => {
      const xy = [170, 280, 390], hy = [170, 280, 390];
      let s = hd('The error, flowing backward');
      xy.forEach(a => hy.forEach(b => { s += line(142, a, 398, b, 'k', { sw: 1.3 }); }));
      hy.forEach(a => { s += line(442, a, 692, 280, 'k', { sw: 1.3 }); });
      s += ['x_1', 'x_j', 'x_d'].map((l, i) => node(120, xy[i], 22, 'b', l, { ls: 14 })).join('') + ['z_1', 'z_h', 'z_H'].map((l, i) => node(420, hy[i], 22, 'v', l, { ls: 14 })).join('') + node(720, 280, 28, 'v', 'y', { ls: 20 });
      s += fm(720, 340, 'r − y', { s: 18, c: 'r', a: 'middle' });
      s += frag(1, hy.map(y => arr(692, 280 + (y - 280) * 0.04, 446, y + (y === 280 ? -12 : 0), 'r', { sw: 2.5 })).join('') + fm(570, 262, '(r − y) v_h', { s: 16, c: 'r', a: 'middle' }) +
        card(790, 150, 195, 104, 'a share of the blame', ['vₕ large: much of it', 'vₕ near 0: almost none'], 'r', { sans: 1, bs: 14, lh: 24 }));
      s += frag(2, fm(420, 330, '× z_h(1 − z_h)', { s: 15, c: 'r', a: 'middle' }) + arr(398, 296, 144, 290, 'r', { sw: 2.2 }) + fm(250, 318, '× x_j', { s: 15, c: 'r', a: 'middle' }) +
        t(855, 300, 'backpropagation', { a: 'middle', s: 18, c: 'g', w: 700 }));
      return s + frag(3, t(500, 490, 'compute every change from the current weights, then update them all', { a: 'middle', s: 18, c: 'i', w: 600 }));
    } });

  add({ s: 3, ti: 'One step, with numbers', b: '2.12',
    tech: 'Top: blue x = 1 → violet z → violet y, with gold labels "w₀ = 0, w₁ = 0.5" and "v₀ = 0.1, v₁ = 0.8"; right: "r = 1, η = 1". Step 1, "forward" column: z = sigmoid(0 + 0.5·1) = 0.622 · y = 0.1 + 0.8·0.622 = 0.598 · r − y = 0.402 (rose). Step 2, "backward" column: Δv₁ = 0.402 · 0.622 = 0.250 · Δv₀ = 0.402 · Δw₁ = 0.402 · 0.8 · 0.622 · 0.378 · 1 = 0.076 (green). Step 3: caption "both use the old v₁ = 0.8; apply them only now".',
    mo: ['The tiny network.', 'Forward.', 'Backward.', 'Then update.'],
    vo: "Let's do one step with numbers. One input, x equals one, one hidden unit, and a linear output. The hidden weights are zero and zero point five, the output weights zero point one and zero point eight, the target is one, and eta is one. {s1} Forward: the hidden unit computes the sigmoid of zero point five, which is zero point six two two. The output is zero point one, plus zero point eight times that: zero point five nine eight. So the error is zero point four zero two. {s2} Backward: the output weight changes by the error times the hidden value: zero point two five. The hidden weight changes by the error, times v, zero point eight, times the sigmoid's slope, zero point six two two times zero point three seven eight, times the input: about zero point zero seven six. {s3} Both changes used the old value of v. Only now do we apply them.",
    why: 'Makes every factor of the update concrete.',
    svg: () => {
      let s = hd('One step, with numbers') + node(120, 150, 28, 'b', '1', { ls: 20 }) + wire(120, 150, 380, 150, 28, 30, 'a', { l: 'w₀ = 0, w₁ = 0.5', ls: 14 }) + node(380, 150, 30, 'v', 'z', { ls: 20 }) +
        wire(380, 150, 640, 150, 30, 30, 'a', { l: 'v₀ = 0.1, v₁ = 0.8', ls: 14 }) + node(640, 150, 30, 'v', 'y', { ls: 20 }) + cap(120, 205, 'x', { a: 'middle', s: 16 }) + fm(720, 157, 'r = 1, η = 1', { s: 18 });
      s += frag(1, t(60, 260, 'forward', { s: 16, c: 'd', w: 700 }) + fm(60, 300, 'z = sigmoid(0 + 0.5·1) = 0.622', { s: 17 }) + fm(60, 340, 'y = 0.1 + 0.8·0.622 = 0.598', { s: 17 }) + fm(60, 380, 'r − y = 0.402', { s: 17, c: 'r' }));
      s += frag(2, t(520, 260, 'backward', { s: 16, c: 'd', w: 700 }) + fm(520, 300, 'Δv_1 = 0.402 · 0.622 = 0.250', { s: 17, c: 'g' }) + fm(520, 340, 'Δv_0 = 0.402', { s: 17, c: 'g' }) +
        fm(520, 380, 'Δw_1 = 0.402 · 0.8 · 0.622 · 0.378 · 1', { s: 17, c: 'g' }) + fm(520, 416, '    = 0.076', { s: 17, c: 'g' }));
      return s + frag(3, t(500, 490, 'both use the old v₁ = 0.8; apply them only now', { a: 'middle', s: 18, c: 'i', w: 600 }));
    } });

  add({ s: 3, ti: 'Pause: a unit with no say', b: '2.13',
    tech: 'Gold card: "Suppose v_h = 0. What is Δw_hj?" and the update Δw_hj = η Σ_t (r − y) v_h z_h(1 − z_h) x_j with v_h ringed in gold. Ring top right. Step 1: green "zero: no say in the output, no share of the blame"; caption "until v_h itself moves". Step 2: two cards: rose "start every weight at 0: the hidden units stay identical" · gold "start small and random, say in (−0.01, 0.01)" with caption "random: units differ · small: sigmoids not saturated". ' + PAUSE,
    mo: ['The question.', 'Zero.', 'So start small and random.'],
    vo: "Your turn. Suppose a hidden unit's outgoing weight, v h, is exactly zero. What's the change to its incoming weights? <gap 4> {s1} Zero. The error it receives is r minus y, times v h, so a unit with no say in the output gets no blame, and no update, at least until v h itself moves. {s2} That's one reason not to start every weight at zero. Worse, if all the hidden units start identical, they get identical updates, and stay identical forever. So the weights start small and random, say between minus zero point zero one and zero point zero one. Random, so the units differ. Small, so the sigmoids start in their sensitive middle, not flat at zero or one.",
    why: 'Pause 2: reads the update to justify random initialisation.',
    svg: () => {
      let s = hd('Your turn') + pz() + box(60, 90, 800, 120, 'a', { fo: 0.07 }) + t(84, 130, 'Suppose v_h = 0.  What is Δw_hj ?', { s: 22, w: 700 }) +
        fm(84, 180, 'Δw_hj = η Σ_t (r − y) v_h z_h(1 − z_h) x_j', { s: 19 });
      s += frag(1, t(60, 265, 'zero: no say in the output, no share of the blame', { s: 20, c: 'g', w: 700 }) + cap(60, 292, 'until v_h itself moves'));
      return s + frag(2, card(60, 330, 420, 110, 'start every weight at 0', ['the hidden units stay identical:', 'same updates, forever'], 'r', { sans: 1, bs: 15, lh: 24, ts: 17 }) +
        card(520, 330, 420, 110, 'start small and random', ['say between −0.01 and 0.01', 'random: units differ · small: not saturated'], 'a', { sans: 1, bs: 15, lh: 24, ts: 17 }));
    } });

  add({ s: 3, ti: 'Batch, online, minibatch', b: '2.14',
    tech: 'Three rows, each with a pill on the left and twelve small blue squares (the training set). Step 1: "batch": one bracket under all twelve, an arrow to "1 update". Step 2: "online": a tick under each square, "12 updates". Step 3: "minibatch": brackets under groups of four, "3 updates"; caption "usually 32 or so at a time". Step 4: bottom line "one pass through the training set: an epoch".',
    mo: ['When do the weights change?', 'Batch.', 'Online.', 'Minibatch.', 'An epoch.'],
    vo: "When do the weights change? There are three ways. {s1} In batch learning, add up the changes over the whole training set, and update once. {s2} Online, update after every single example, as we've been doing. {s3} In between, minibatches: update after a small group, say thirty two examples. That's the usual choice today. It averages out some of the noise, and suits hardware that works on many examples at once. {s4} Either way, one pass through the whole training set is called an epoch.",
    why: 'The three update schedules, with the vocabulary used later.',
    svg: () => {
      const row = (y, lab, c, groups, n) => pill(40, y + 2, lab, c, { s: 15, w: 130 }) + Array.from({ length: 12 }, (_, i) => sq(210 + i * 40, y, 'b', { w: 30, h: 30 })).join('') +
        groups.map(([a, b]) => line(210 + a * 40, y + 44, 210 + b * 40 - 10, y + 44, c, { sw: 3 })).join('') + arr(700, y + 15, 760, y + 15, c, { sw: 2.5 }) + t(775, y + 22, n, { s: 18, c, w: 700 });
      let s = hd('Batch, online, minibatch');
      s += frag(1, row(110, 'batch', 'v', [[0, 12]], '1 update'));
      s += frag(2, row(220, 'online', 'a', Array.from({ length: 12 }, (_, i) => [i, i + 1]), '12 updates'));
      s += frag(3, row(330, 'minibatch', 'g', [[0, 4], [4, 8], [8, 12]], '3 updates') + cap(210, 408, 'in practice, groups of 32 or so'));
      return s + frag(4, t(500, 490, 'one pass through the training set: an epoch', { a: 'middle', s: 20, c: 'i', w: 700 }));
    } });

  /* ============ S4 · A curve, learned ============ */
  add({ s: 4, ti: 'Learning a curve', b: '2.15',
    tech: 'Plot over x from −0.5 to 0.5: twenty blue training points (sin 6x plus noise of standard deviation 0.1), the true curve sin 6x as a dim dashed line. Legend at right. Step 1: the fit after 100 epochs (slate). Step 2: after 200 (gold). Step 3: after 300 (green, thicker); caption "near the left edge, where the points run out, it is off". Two hidden units, online backpropagation, η = 0.5 (computed).',
    mo: ['Twenty noisy points from sin 6x.', 'After 100 epochs.', 'After 200.', 'After 300.'],
    vo: "Now a real problem: learning a curve, sine of six x, from twenty noisy points, with just two hidden units. {s1} After a hundred passes through the data, the fit has the rising middle, and not much else. {s2} After two hundred, it's still wrong, just differently. {s3} After three hundred, it follows the wave across the data. Near the left edge, where the points run out, it's still off.",
    why: 'Backpropagation on a problem small enough to see whole.',
    svg: () => {
      const M = plane2(310, 290, 520, 180), F = S.fits;
      let s = hd('Learning a curve') + grid(M, -0.5, 0.52, -1.25, 1.25, { nogrid: 1, xl: 'x', yl: 'y' }) + fx(M, S.grid, S.f, 'd', { sw: 2, dash: 1 }) +
        S.xt.map((x, i) => dot(M, [x, S.rt[i]], 'b', { r: 5 })).join('') + t(M(-0.5, 0)[0], M(0, 0)[1] + 20, '−0.5', { a: 'middle', s: 12, c: 'd' }) + t(M(0.5, 0)[0], M(0, 0)[1] + 20, '0.5', { a: 'middle', s: 12, c: 'd' });
      const lg = (y, c, l, o = {}) => line(640, y - 5, 680, y - 5, c, { sw: 3, dash: o.dash }) + t(692, y, l, { s: 16, c: o.tc || c });
      s += `<circle cx="660" cy="125" r="5" fill="${col('b')}"/>` + t(692, 130, '20 training points', { s: 16, c: 'b' }) + lg(165, 'd', 'sin 6x', { dash: 1 });
      s += frag(1, fx(M, S.grid, F['100'], 's', { sw: 2.5 }) + lg(205, 's', 'after 100 epochs'));
      s += frag(2, fx(M, S.grid, F['200'], 'a', { sw: 2.5 }) + lg(245, 'a', 'after 200'));
      return s + frag(3, fx(M, S.grid, F['300'], 'g', { sw: 3.5 }) + lg(285, 'g', 'after 300') + cap(640, 340, 'two hidden units, η = 0.5') + cap(640, 365, 'one example at a time') +
        t(640, 420, 'near the left edge, where', { s: 15, c: 'r' }) + t(640, 444, 'the points run out, it is off', { s: 15, c: 'r' }));
    } });

  add({ s: 4, ti: 'Error, pass by pass', b: '2.16',
    tech: 'Axes: epochs 0 to 300 across, mean squared error 0 to 0.75 up, ticks 100/200/300 and 0.25/0.5. Blue training error per epoch (computed). Step 1: gold validation error on 20 fresh points. Step 2: two notes at right: "bumpy: one example per update, η = 0.5" · "after 300: 0.020 training, 0.056 validation".',
    mo: ['Training error.', 'Validation error.', 'Bumpy, but falling.'],
    vo: "Here's the training error after every pass: the mean squared difference on the twenty points. {s1} And here's the error on twenty fresh points the network never trained on: the validation error. It runs above the training error, as it should. {s2} Both curves are bumpy, because each update follows a single example, with a fairly large learning factor. But the trend is down: after three hundred passes, zero point zero two on the training data, and zero point zero five six on the new points.",
    why: 'Introduces the validation curve that the overtraining discussion builds on.',
    svg: () => {
      const M = plane2(90, 470, 1.65, 300), C = S.curve, ep = C.map((_, i) => i + 1);
      let s = hd('Error, pass by pass') + grid(M, 0, 305, 0, 1.12, { nogrid: 1 }) + [100, 200, 300].map(x => t(M(x, 0)[0], 492, String(x), { a: 'middle', s: 12, c: 'd' })).join('') +
        [0.25, 0.5, 0.75, 1].map(y => t(M(0, y)[0] - 8, M(0, y)[1] + 4, String(y), { a: 'end', s: 12, c: 'd' }) + line(M(0, y)[0], M(0, y)[1], M(300, y)[0], M(0, y)[1], '#262b34', { sw: 1 })).join('') +
        cap(M(150, 0)[0], 520, 'epoch', { a: 'middle' }) + t(100, 116, 'mean squared error', { s: 13, c: 'd' });
      s += fx(M, ep, C.map(c => c[0]), 'b', { sw: 2 }) + t(640, 160, 'training', { s: 17, c: 'b', w: 700 });
      s += frag(1, fx(M, ep, C.map(c => c[1]), 'a', { sw: 2 }) + t(640, 195, 'validation: 20 fresh points', { s: 17, c: 'a', w: 700 }));
      return s + frag(2, card(630, 250, 340, 70, 'bumpy', ['one example per update, η = 0.5'], 'd', { sans: 1, bs: 15, tc: 'i' }) +
        card(630, 340, 340, 70, 'after 300 passes', ['0.020 training · 0.056 validation'], 'g', { sans: 1, bs: 15 }));
    } });

  add({ s: 4, ti: 'How the fit is built', b: '2.17',
    tech: 'Three panels over x from −0.5 to 0.5, revealed in turn (computed from the trained weights). 1 "two lines": cyan 11.79x − 0.37 (steep) and violet 3.83x − 1.42 (gentle). 2 "two soft steps": their sigmoids, 0 to 1. 3 "scaled and added": cyan 3.10·z₁, violet −3.44·z₂, then the green sum plus v₀ = −0.65 with the training points faint. Bottom caption: "each hidden unit adds one bend".',
    mo: ['Take the units apart.', 'Two lines.', 'Two soft steps.', 'Scaled by v.', 'Added: the curve.'],
    vo: "How do two hidden units make a wave? Take them apart. {s1} Each hidden unit first computes a line in x. One is steep, one gentle. {s2} The sigmoid turns each line into a soft step: a sharp step up just right of zero, and a slow rise further along. {s3} The output weights scale them: the first by three point one, the second by minus three point four four, which turns it into a step down. {s4} Add them, plus the output's bias, and there's the curve: down, up, and back down. Each hidden unit contributes one bend.",
    why: 'Opens the trained network so the viewer sees how sigmoids compose.',
    svg: () => {
      const G = S.grid, c1 = 'c', c2 = 'v';
      const pan = (x0, title, y0, y1) => { const uy = 280 / (y1 - y0), M = plane2(x0 + 135, 150 + y1 * uy, 260, uy); return [M, box(x0, 120, 290, 330, 'k', { fo: 0.03 }) + t(x0 + 14, 145, title, { s: 15, w: 700 }) + line(...M(-0.5, 0), ...M(0.5, 0), '#4a505c', { sw: 1.3 }) + line(...M(0, y0), ...M(0, y1), '#4a505c', { sw: 1.3 })]; };
      const [A, a] = pan(30, '1 · two lines', -7, 6), [B, b] = pan(355, '2 · two soft steps', -0.1, 1.1), [C, c] = pan(680, '3 · scaled and added', -2.4, 3.3);
      let s = hd('How the fit is built');
      s += frag(1, a + fx(A, G, S.lin[0], c1, { sw: 2.5 }) + fx(A, G, S.lin[1], c2, { sw: 2.5 }) + cap(50, 435, 'steep: z₁   gentle: z₂'));
      s += frag(2, b + fx(B, G, S.hid[0], c1, { sw: 2.5 }) + fx(B, G, S.hid[1], c2, { sw: 2.5 }) + cap(375, 435, 'sigmoid of each line'));
      s += frag(3, c + fx(C, G, S.contrib[0], c1, { sw: 2.2 }) + fx(C, G, S.contrib[1], c2, { sw: 2.2 }) + t(700, 180, '× 3.10', { s: 14, c: c1, m: 1 }) + t(700, 425, '× −3.44', { s: 14, c: c2, m: 1 }));
      return s + frag(4, fx(C, G, S.out, 'g', { sw: 3.5 }) + S.xt.map((x, i) => `<circle cx="${C(x, S.rt[i])[0]}" cy="${C(x, S.rt[i])[1]}" r="3.5" fill="${col('b')}" opacity="0.55"/>`).join('') + t(855, 425, '+ v₀ = −0.65', { s: 14, c: 'g', m: 1 }) +
        t(500, 505, 'each hidden unit adds one bend', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'Pause: two steps make…', b: '2.18',
    tech: 'Gold card: "Two soft steps up, the second slightly later. Multiply the second by −1 and add. What shape?" Ring top right. Plot over 0 to 1: cyan sigmoid(30(x − 0.3)) and rose −sigmoid(30(x − 0.55)). Step 1: their green sum, a bump between 0.3 and 0.55; green "a bump"; caption "more units, more bumps: enough bumps make any curve". ' + PAUSE,
    mo: ['The question.', 'A bump.'],
    vo: "Your turn. Take two soft steps up, one slightly after the other. Multiply the second by minus one, and add. What shape do you get? <gap 4> {s1} A bump: up at the first step, and back down at the second. And with enough bumps, of any heights, you can build any curve. That's another way to see why one hidden layer is enough to approximate any continuous function, given enough units.",
    why: 'Pause 3: ties the trained example back to universal approximation.',
    svg: () => {
      const M = plane2(140, 350, 500, 135), xs = Array.from({ length: 101 }, (_, i) => i / 100);
      const s1 = xs.map(x => sg(30 * (x - 0.3))), s2 = xs.map(x => -sg(30 * (x - 0.55)));
      let s = hd('Your turn') + pz() + box(60, 90, 800, 96, 'a', { fo: 0.07 }) + t(84, 130, 'Two soft steps up, the second slightly later.', { s: 20, w: 700 }) + t(84, 164, 'Multiply the second by −1 and add. What shape?', { s: 20, w: 700 });
      s += grid(M, 0, 1.04, -1.1, 1.15, { nogrid: 1, xl: 'x' }) + fx(M, xs, s1, 'c', { sw: 2.5 }) + fx(M, xs, s2, 'r', { sw: 2.5 }) + t(M(1, 1)[0] + 10, M(1, 1)[1] + 5, 'step', { s: 14, c: 'c' }) + t(M(1, -1)[0] + 10, M(1, -1)[1] + 5, '−1 × later step', { s: 14, c: 'r' });
      return s + frag(1, fx(M, xs, xs.map((_, i) => s1[i] + s2[i]), 'g', { sw: 4 }) + t(780, 300, 'a bump', { s: 22, c: 'g', w: 700 }) + cap(780, 328, 'more units, more bumps:') + cap(780, 350, 'enough bumps make any curve'));
    } });

  /* ============ S5 · Classes and labels ============ */
  add({ s: 5, ti: 'Several outputs', b: '2.19',
    tech: 'Left: blue x_j wired to one violet hidden unit z_h, which is wired to three violet outputs y₁, y_i, y_K, gold weights v₁h, v_ih, v_Kh. Right, mono: Δv_ih = η Σ_t (r_i − y_i) z_h. Step 1: rose arrows from each output back to z_h, each labelled (r_i − y_i); right, green Δw_hj = η Σ_t [Σ_i (r_i − y_i) v_ih] z_h(1 − z_h) x_j over two lines, caption "the hidden unit adds up the blame from every output".',
    mo: ['Each output has its own error.', 'A hidden unit sums the blame.'],
    vo: "Most problems have more than one output. The outputs share the hidden layer, and each has its own weights, v i h. Each output updates exactly as before, with its own error, r i minus y i. {s1} A hidden unit now feeds every output, so it collects blame from all of them: the sum over i of r i minus y i, times v i h. That sum replaces the single error term, and the rest of the update is unchanged.",
    why: 'Generalises the hidden update to several outputs.',
    svg: () => {
      const oy = [150, 280, 410], lab = ['v_1h', 'v_ih', 'v_Kh'];
      let s = hd('Several outputs') + wire(90, 280, 260, 280, 22, 26, 'd') + node(90, 280, 22, 'b', 'x_j', { ls: 14 }) + node(260, 280, 26, 'v', 'z_h', { ls: 15 });
      oy.forEach((y, i) => { s += wire(260, 280, 470, y, 26, 24, 'a', { l: lab[i], lf: 0.55, lo: [0, i === 2 ? 22 : -8] }); });
      s += ['y_1', 'y_i', 'y_K'].map((l, i) => node(470, oy[i], 24, 'v', l, { ls: 14 })).join('') + fm(610, 205, 'Δv_ih = η Σ_t (r_i − y_i) z_h', { s: 18 });
      return s + frag(1, oy.map(y => arr(446, y + (y - 280) * -0.02 + 14, 288, 280 + (y - 280) * 0.08 + 10, 'r', { sw: 2 })).join('') + oy.map((y, i) => fm(505, y + 6, 'r_' + ['1', 'i', 'K'][i] + ' − y_' + ['1', 'i', 'K'][i], { s: 14, c: 'r' })).join('') +
        box(600, 240, 385, 100, 'g', { fo: 0.08 }) + fm(612, 278, 'Δw_hj = η Σ_t [Σ_i (r_i − y_i) v_ih]', { s: 17, c: 'g' }) + fm(612, 314, '        × z_h(1 − z_h) x_j', { s: 17, c: 'g' }) +
        cap(610, 370, 'the hidden unit adds up the blame from every output'));
    } });

  add({ s: 5, ti: 'Classes', b: '2.20 2.21',
    tech: 'Three row cards, revealed one per step: regression · y = Σ v_h z_h + v₀ · error 1/2 (r − y)²; two classes · y = sigmoid(Σ v_h z_h + v₀) · cross-entropy; K classes · y_i = softmax over Σ v_ih z_h + v_i0 · cross-entropy. Each row ends in the same green update Δv = η Σ (r − y) z. Step 3: green "same update equations; only y differs" and caption "the outputs estimate the posterior class probabilities".',
    mo: ['Regression, as before.', 'Two classes.', 'K classes.', 'The same updates.'],
    vo: "What about classification? Here's regression, as we had it. {s1} With two classes, put a sigmoid on the output, so it estimates the probability of class one, and use cross-entropy as the error. {s2} With K classes, use K outputs with a softmax, and cross-entropy again. {s3} Work through the derivatives, and the update equations come out exactly the same as for regression. The values differ, since y is now a sigmoid or a softmax, but the form doesn't. And a network trained this way estimates the posterior probability of each class.",
    why: 'One table for the three output types.',
    svg: () => {
      const R = [['regression', 'y = Σ v_h z_h + v_0', '1/2 (r − y)²', 'b'], ['two classes', 'y = sigmoid(Σ v_h z_h + v_0)', 'cross-entropy', 'c'], ['K classes', 'y_i = softmax(Σ v_ih z_h + v_i0)', 'cross-entropy', 'v']];
      const row = ([n, o, e, c], i) => { const y = 95 + i * 105; return box(40, y, 920, 88, c, { fo: 0.07 }) + t(60, y + 30, n, { s: 18, c, w: 700 }) + fm(60, y + 64, o, { s: 15 }) + t(520, y + 30, 'error', { s: 13, c: 'd' }) + fm(520, y + 60, e, { s: 15, c: 'r' }) + fm(730, y + 50, 'Δv = η Σ (r − y) z', { s: 15, c: 'g' }); };
      return hd('Classes') + row(R[0], 0) + frag(1, row(R[1], 1)) + frag(2, row(R[2], 2)) +
        frag(3, t(500, 445, 'same update equations; only y differs', { a: 'middle', s: 21, c: 'g', w: 700 }) + cap(500, 475, 'the outputs estimate the posterior class probabilities', { a: 'middle' }));
    } });

  add({ s: 5, ti: 'Several labels at once', b: '2.22',
    tech: 'Left: a photo card (rounded frame with a simple horizon, sun and two figures) with tags: green "beach ✓", green "people ✓", rose "night ✗". Step 1: right, a shared hidden layer (three violet units) wired to three cyan sigmoid outputs labelled beach, people, night; mono E = − Σ_i [r_i log y_i + (1 − r_i) log(1 − y_i)]. Step 2: green "K two-class problems, one shared hidden layer"; caption "features learned for one label help the others".',
    mo: ['An example with several labels.', 'One sigmoid output per label.', 'Shared hidden units.'],
    vo: "Sometimes an example carries several labels at once. A photo can show a beach, and people, and not be taken at night. {s1} Use one sigmoid output per label, all sharing the hidden layer, and add up a two-class cross-entropy for each. {s2} It's K two-class problems trained together, and once again, the update equations are the same. The shared hidden layer is the point: features learned for one label help the others.",
    why: 'Multi-label outputs, a common practical case.',
    svg: () => {
      let s = hd('Several labels at once') + box(60, 110, 300, 200, 's', { fo: 0.05 }) + line(60, 230, 360, 230, 'b', { sw: 2 }) + `<circle cx="300" cy="160" r="22" fill="${col('a')}" fill-opacity="0.5"/>` +
        [150, 190].map(x => `<circle cx="${x}" cy="246" r="9" fill="${col('p')}"/>` + line(x, 255, x, 290, 'p', { sw: 4 })).join('') +
        pill(60, 330, 'beach ✓', 'g', { s: 15 }) + pill(180, 330, 'people ✓', 'g', { s: 15 }) + pill(310, 330, 'night ✗', 'r', { s: 15 });
      const hy = [150, 240, 330], oy = [150, 240, 330];
      let n = '';
      hy.forEach(a => oy.forEach(b => { n += line(552, a, 718, b, 'k', { sw: 1.4 }); }));
      n += hy.map(y => node(530, y, 22, 'v', null)).join('') + oy.map((y, i) => node(740, y, 22, 'c', null) + glyph(740, y, 'sig', 'c') + t(775, y + 6, ['beach', 'people', 'night'][i], { s: 16, c: 'c' })).join('') + arr(440, 240, 500, 240, 'd', { sw: 2 }) + cap(530, 380, 'shared', { a: 'middle' });
      s += frag(1, n + fm(410, 440, 'E = − Σ_i [r_i log y_i + (1 − r_i) log(1 − y_i)]', { s: 16, c: 'r' }));
      return s + frag(2, t(410, 490, 'K two-class problems, one shared hidden layer', { s: 19, c: 'g', w: 700 }) + cap(410, 518, 'features learned for one label help the others'));
    } });

  /* ============ S6 · In practice ============ */
  add({ s: 6, ti: 'The whole algorithm', b: '2.23',
    tech: 'A mono pseudocode box, lines revealed in steps: 1 "initialise all v_ih and w_hj at random in (−0.01, 0.01)"; 2 "repeat: for each (x, r) in random order: z_h ← sigmoid(w_hᵀx); y_i ← v_iᵀz"; 3 "Δv_i ← η (r_i − y_i) z; Δw_h ← η [Σ_i (r_i − y_i) v_ih] z_h(1 − z_h) x"; 4 "v_i ← v_i + Δv_i; w_h ← w_h + Δw_h; until the error stops falling". Labels at right: forward (cyan), backward (rose), update (green).',
    mo: ['The algorithm.', 'Initialise.', 'Forward.', 'Backward.', 'Update, repeat.'],
    vo: "Here's the whole algorithm, for online training. {s1} Start with small random weights. {s2} Then, over and over, take the examples in random order. For each, run it forward: the hidden values, then the outputs. {s3} Compute the output changes and the hidden changes, both from the current weights. {s4} Update, and move on to the next example. Stop when the error stops falling.",
    why: 'Everything on one screen.',
    svg: () => {
      const L = [[1, 'initialise all v_ih, w_hj at random in (−0.01, 0.01)', 'i'], [2, 'repeat', 'i'], [2, '  for each (x, r), in random order:', 'i'], [2, '    z_h ← sigmoid(w_hᵀx)', 'c'], [2, '    y_i ← v_iᵀz', 'c'],
        [3, '    Δv_i ← η (r_i − y_i) z', 'r'], [3, '    Δw_h ← η [Σ_i (r_i − y_i) v_ih] z_h(1 − z_h) x', 'r'], [4, '    v_i ← v_i + Δv_i ;   w_h ← w_h + Δw_h', 'g'], [4, 'until the error stops falling', 'i']];
      let s = hd('The whole algorithm') + box(60, 90, 880, 420, 's', { fo: 0.04 });
      const by = {};
      L.forEach(([k, l, c], i) => { (by[k] = by[k] || []).push(fm(90, 135 + i * 42, l, { s: 18, c })); });
      [[3, 'forward', 'c', 3.5], [5, 'backward', 'r', 5.5], [7, 'update', 'g', 7]].forEach(([k, l, c, i]) => { by[k === 3 ? 2 : k === 5 ? 3 : 4].push(t(910, 135 + i * 42, l, { a: 'end', s: 15, c, w: 700 })); });
      return s + [1, 2, 3, 4].map(k => frag(k, by[k].join(''))).join('');
    } });

  add({ s: 6, ti: 'It does not always work', b: '2.24',
    tech: 'Forty dots (8 × 5), one per random start of exclusive-or training (weights in (−1, 1), η = 0.5, 4000 epochs; computed). Step 1: the 26 successes turn green; "26 of 40 learn it". Step 2: right, the hidden code one success found: table input → z₁, z₂, y: 00 → 0.96, 0.00, 0.00; 01 → 0.01, 0.03, 1.00; 10 → 0.01, 0.03, 1.00; 11 → 0.00, 0.95, 0.00; caption "z₁ detects 00, z₂ detects 11, the output fires when neither does". Step 3: the 14 failures turn rose; a failure\'s outputs 0.00, 0.51, 1.00, 0.51; rose "stuck: small steps no longer help"; green "train from several random starts; keep the best".',
    mo: ['Forty random starts.', 'Twenty six succeed.', 'A different solution.', 'Fourteen get stuck.'],
    vo: "Does it always work? Here's exclusive or again, trained by backpropagation forty times, from forty different random starts, for four thousand passes each. {s1} Twenty six of the runs learn it. {s2} And look at what one of them learned. It didn't find our two lines. Its first hidden unit fires only on zero, zero, its second only on one, one, and the output says yes when neither fires. A different solution, and just as good. {s3} The other fourteen get stuck. A typical one gets two rows right, and sits at one half on the other two, for good. Small steps no longer reduce its error, and small steps are all gradient descent takes. The practical answer is simple: train from several random starts, and keep the best.",
    why: 'Honest about local minima, with real counts.',
    svg: () => {
      const ok = XO.ok, at = i => [70 + (i % 8) * 46, 140 + Math.floor(i / 8) * 46];
      let s = hd('It does not always work') + ok.map((_, i) => `<circle cx="${at(i)[0]}" cy="${at(i)[1]}" r="14" fill="none" stroke="${col('s')}" stroke-width="2"/>`).join('') + cap(60, 105, '40 random starts, 4000 passes each');
      s += frag(1, ok.map((g, i) => g ? `<circle cx="${at(i)[0]}" cy="${at(i)[1]}" r="14" fill="${col('g')}" fill-opacity="0.85"/>` : '').join('') + t(60, 400, '26 of 40 learn it', { s: 20, c: 'g', w: 700 }));
      const Z = XO.Z, Y = XO.y, inp = ['00', '01', '10', '11'];
      s += frag(2, ['x', 'z₁', 'z₂', 'y'].map((l, i) => t(560 + i * 90 + 30, 120, l, { a: 'middle', s: 15, c: i ? i < 3 ? 'v' : 'g' : 'b' })).join('') +
        inp.map((x, k) => cells(560, 132 + k * 46, [x, Z[k][0].toFixed(2), Z[k][1].toFixed(2), Y[k].toFixed(2)], { w: 80, gap: 10, s: 16, h: 38, hi: [null, null, null, Y[k] > 0.5 ? 'g' : 'p'], c: 's' })).join('') +
        cap(560, 340, 'z₁ detects 00, z₂ detects 11; the output fires when neither does'));
      return s + frag(3, ok.map((g, i) => g ? '' : `<circle cx="${at(i)[0]}" cy="${at(i)[1]}" r="14" fill="${col('r')}" fill-opacity="0.8"/>`).join('') + t(60, 432, '14 get stuck', { s: 20, c: 'r', w: 700 }) +
        t(560, 395, 'a stuck run:', { s: 15, c: 'r', w: 700 }) + fm(680, 395, XO.failY.map(v => v.toFixed(2)).join('  '), { s: 15, c: 'r' }) + cap(560, 420, 'small steps no longer reduce the error') +
        t(500, 505, 'train from several random starts; keep the best', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 6, ti: 'Errors flow backward', b: '2.25',
    tech: 'Three takeaway lines: violet "a nonlinear hidden layer maps the inputs to a space where a line is enough" · cyan "one hidden layer can approximate any continuous function, given enough units" · rose "backpropagation: each error flows back along the weights". Step 1: "next: what the hidden units learn, and how not to learn too much" and the title "Errors Flow Backward" in green.',
    mo: ['Three takeaways.', 'Errors Flow Backward.'],
    vo: "So: a hidden layer of nonlinear units maps the inputs into a space where a line is enough. With enough hidden units, one layer can approximate any continuous function. And backpropagation trains it: each output's error flows back along the weights, and every weight moves by the learning factor, times the error it receives, times its input. {s1} Next: what those hidden units actually learn, and how to stop a network from learning too much.",
    why: 'Recap.',
    svg: () => hd('Errors flow backward') + [['a nonlinear middle maps the inputs to where a line is enough', 'v'], ['one hidden layer can approximate any continuous function', 'c'], ['backpropagation: each error flows back along the weights', 'r']].map(([l, c], i) =>
      box(60, 100 + i * 80, 880, 62, c, { fo: 0.07 }) + t(90, 140 + i * 80, l, { s: 21, w: 700, c })).join('') +
      frag(1, t(500, 420, 'next: what the hidden units learn, and how not to learn too much', { a: 'middle', s: 19, c: 'd' }) + t(500, 490, 'Errors Flow Backward', { a: 'middle', s: 46, c: 'g', w: 800 })) });


  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
