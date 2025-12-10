function printT(rows) {
    let mid = (rows + 1) / 2;
    for (let i = 1; i <= rows; i++) {
        let line = "";
        for (let j = 1; j <= rows; j++) {
            if (i === 1 || j === mid) {
                line += "*";
            } else {
                line += " ";
            }
        }
        console.log(line);
    }
}

printT(5);
