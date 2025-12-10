function printI(rows) {
    for (let i = 1; i <= rows; i++) {
        let line = "";
        for (let j = 1; j <= rows; j++) {
            if (i === 1 || i === rows || j === Math.ceil(rows / 2)) {
                line += "*";
            } else {
                line += " ";
            }
        }
        console.log(line);
    }
}

printI(5);
