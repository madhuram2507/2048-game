const grid = document.getElementById("grid-container");
let board = Array(4).fill().map(() => Array(4).fill(0));

function draw() {
  grid.innerHTML = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.textContent = board[r][c] || "";
      tile.style.background = board[r][c] ? "#eee4da" : "#cdc1b4";
      grid.appendChild(tile);
    }
  }
}

function spawnTile() {
  const empty = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++)
      if (!board[r][c]) empty.push([r, c]);
  if (empty.length) {
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    board[r][c] = Math.random() < 0.9 ? 2 : 4;
  }
}

function compress(row) {
  row = row.filter(x => x);
  while (row.length < 4) row.push(0);
  return row;
}

function merge(row) {
  for (let i = 0; i < 3; i++) {
    if (row[i] && row[i] === row[i + 1]) {
      row[i] *= 2;
      row[i + 1] = 0;
    }
  }
  return row;
}

function moveLeft() {
  for (let i = 0; i < 4; i++) {
    let row = compress(board[i]);
    row = merge(row);
    row = compress(row);
    board[i] = row;
  }
  spawnTile();
  draw();
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") moveLeft();
});

spawnTile();
spawnTile();
draw();
