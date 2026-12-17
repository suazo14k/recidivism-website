
function showAssessment() {

    // Get all selected factors
    const factors = document.querySelectorAll(
        '.factor input:checked'
    );

    const result = document.getElementById(
        'assessment-result'
    );

    let selectedFactors = "";

    if (factors.length === 0) {
        selectedFactors = "<p>You did not select any factors.</p>";
    } else {
        selectedFactors = "<h3>Your Selected Factors:</h3><ul>";

        factors.forEach(function(factor) {
            selectedFactors += "<li>" + factor.value + "</li>";
        });

        selectedFactors += "</ul>";
    }

    // Display results
    result.innerHTML = `
        ${selectedFactors}

        <h3>Think About Your Decisions</h3>

        <p>1. Why did you choose these factors?</p>

        <p>2. Which factors do you think might create unfair
        or biased results?</p>

        <p>3. Should rehabilitation and personal improvement
        matter more than someone's past?</p>

        <p>4. Should an algorithm have the power to influence
        someone's future?</p>

        <p><strong>Remember:</strong> Your selections do not
        calculate a real risk score. This activity is designed
        to encourage discussion about fairness and bias.</p>
    `;

    result.style.display = "block";
}
