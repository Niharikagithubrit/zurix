// Onboarding JavaScript

let currentStep = 1;
const totalSteps = 3;

function nextStep() {
    if (currentStep < totalSteps) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
    }
}

function prevStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
    }
}

function skipStep() {
    if (currentStep < totalSteps) {
        nextStep();
    }
}

function selectPlan(plan) {
    console.log('Selected plan:', plan);
    // In production, save plan selection and proceed
    setTimeout(() => {
        nextStep();
    }, 500);
}

function updateProgress() {
    const progressFill = document.querySelector('.progress-fill');
    const progress = (currentStep / totalSteps) * 100;
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Initialize
updateProgress();

