
function analyzeCode() {

    const code = document.getElementById("code").value;
    const language = document.getElementById("language").value;
    const result = document.getElementById("result");

    if (code.trim() === "") {
        result.innerHTML = `
            <h3>Analysis Results</h3>
            <p>Please enter some code first!</p>
        `;
        return;
    }

    let errors = [];

    // Check for unmatched brackets
    let stack = [];
    let pairs = { ')': '(', '}': '{', ']': '[' };
    let mismatch = false;

    for (let char of code) {
        if ("({[".includes(char)) {
            stack.push(char);
        } else if (")}]".includes(char)) {
            if (stack.pop() !== pairs[char]) {
                mismatch = true;
                break;
            }
        }
    }

    if (mismatch || stack.length > 0) {
        errors.push({
            name: "Unmatched Brackets",
            explanation: "Some opening and closing brackets do not match.",
            fix: "Check whether every opening bracket has a matching closing bracket."
        });
    }

    // Python checks
    if (language === "python") {

        let lines = code.split("\n");

        lines.forEach((line, index) => {

            let trimmed = line.trim();

            if (/^(if|elif|else|for|while|def|class|try|except|finally|with)\b/.test(trimmed)
                && !trimmed.startsWith("#")
                && !trimmed.endsWith(":")) {

                errors.push({
                    name: "Missing Colon",
                    explanation: `A colon is missing on line ${index + 1}.`,
                    fix: "Add a colon (:) at the end of the statement."
                });
            }

            if (/^\s*print\s+[^(\s]/.test(line) && !trimmed.startsWith("#")) {
                errors.push({
                    name: "Possible Print Syntax Error",
                    explanation: `Check the print statement on line ${index + 1}.`,
                    fix: "Use print() with parentheses in Python 3."
                });
            }
        });
    }

    // Java checks
    if (language === "java") {

        let lines = code.split("\n");

        lines.forEach((line, index) => {

            let trimmed = line.trim();

            if (/^(int|double|float|long|boolean|char|String)\s+\w+\s*=/.test(trimmed)
                && !trimmed.endsWith(";")) {

                errors.push({
                    name: "Missing Semicolon",
                    explanation: `A semicolon may be missing on line ${index + 1}.`,
                    fix: "Add a semicolon (;) at the end of the statement."
                });
            }
        });
    }

    // JavaScript checks
    if (language === "javascript") {

        let lines = code.split("\n");

        lines.forEach((line, index) => {

            let trimmed = line.trim();

            if (/^(let|const|var)\s+\w+\s*=/.test(trimmed)
                && !/[;{}]$/.test(trimmed)) {

                errors.push({
                    name: "Possible Missing Semicolon",
                    explanation: `Check the statement on line ${index + 1}.`,
                    fix: "Add a semicolon (;) if required by your coding style."
                });
            }
        });
    }

    // Display results
    let output = "<h3>Analysis Results</h3>";

    if (errors.length === 0) {

        output += `
            <p class="success">
                ✓ No common errors detected!
            </p>
            <p>Note: This basic analyzer cannot guarantee that
            your code is completely error-free.</p>
        `;

    } else {

        output += `<p>Found ${errors.length} possible issue(s):</p>`;

        errors.forEach((error, index) => {

            output += `
                <div class="issue">
                    <strong>${index + 1}. ${error.name}</strong>
                    <p>${error.explanation}</p>
                    <p><b>Suggested Fix:</b> ${error.fix}</p>
                </div>
            `;
        });
    }

    result.innerHTML = output;
}

function clearCode() {

    document.getElementById("code").value = "";

    document.getElementById("result").innerHTML = `
        <h3>Analysis Results</h3>
        <p>Your error explanations will appear here.</p>
    `;
}
