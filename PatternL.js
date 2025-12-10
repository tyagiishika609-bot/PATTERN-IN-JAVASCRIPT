function printL(rows) {
    for (let i = 1; i <= rows; i++) {
        let line = "";
        for (let j = 1; j <= rows; j++) {
            if (j === 1 || i === rows) {
                line += "*";
            } else {
                line += " ";
            }
        }
        console.log(line);
    }
}

printL(6);
