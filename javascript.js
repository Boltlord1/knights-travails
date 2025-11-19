const moves = [
    [1, 2], [-1, 2],
    [2, 1], [2, -1],
    [1, -2], [-1, -2],
    [-2, 1], [-2, -1]
]

function moveKnight(arr, move) {
    const x = arr[0] + move[0]
    const y = arr[1] + move[1]
    if (x < 0 || x > 7 || y < 0 || y > 7) return null
    return [x, y]
}

class Paths {
    constructor(pos, path = []) {
        if (pos === null) {
            this.pos = null
        }
        else if (path instanceof Array) {
            this.pos = pos.toSpliced()
            const p = path.toSpliced()
            p.push(this.pos)
            this.path = p
        }
        this.next = []
    }
}

const knightTravails = function(start, end) {
    const paths = new Paths(start)
    let main = []
    let shortest = 7
    function recur(path = paths, counter = 0) {
        if (path.pos === null || counter >= shortest) return
        else if (path.pos[0] === end[0] && path.pos[1] === end[1]) {
            main = path.path.toSpliced()
            shortest = counter
            return
        }

        for (const [index, move] of moves.entries()) {
            const next = moveKnight(path.pos, move)
            path.next.push(new Paths(next, path.path))
            const copy = counter + 1
            recur(path.next[index], copy)
        }
    }
    recur()
    console.log(`You made it in ${shortest} moves!`)
    console.log('This was your path:')
    for (const m of main) console.log(m)
}