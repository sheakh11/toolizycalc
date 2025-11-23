// Translation System
const translations = {
    en: {},
    ar: {}
};

let currentLang = 'en';

// Language Toggle
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Update all translatable elements
    const elements = document.querySelectorAll('[data-en]');
    elements.forEach(el => {
        const text = currentLang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
        if (el.tagName === 'INPUT' || el.tagName === 'BUTTON') {
            el.value = text;
        } else if (el.tagName === 'OPTION') {
            el.textContent = text;
        } else {
            el.textContent = text;
        }
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    langToggle.querySelector('.lang-text').textContent = currentLang === 'en' ? 'العربية' : 'English';
}

// Tab Switching
function switchTab(tabName) {
    // Remove active class from all tabs and panels
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.calculator-panel').forEach(panel => panel.classList.remove('active'));
    
    // Add active class to selected tab and panel
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function formatNumber(num) {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(num);
}

function formatPercent(num) {
    return num.toFixed(2) + '%';
}

// Mortgage Calculator
function calculateMortgage() {
    const homePrice = parseFloat(document.getElementById('homePrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const propertyTax = parseFloat(document.getElementById('propertyTax').value);
    const homeInsurance = parseFloat(document.getElementById('homeInsurance').value);
    
    // Calculate loan amount
    const loanAmount = homePrice - downPayment;
    
    // Calculate monthly interest rate
    const monthlyRate = (interestRate / 100) / 12;
    
    // Calculate number of payments
    const numPayments = loanTerm * 12;
    
    // Calculate monthly principal and interest (P&I)
    const principalInterest = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                              (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    // Calculate monthly tax and insurance
    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = homeInsurance / 12;
    
    // Calculate total monthly payment
    const monthlyPayment = principalInterest + monthlyTax + monthlyInsurance;
    
    // Calculate total interest
    const totalInterest = (principalInterest * numPayments) - loanAmount;
    
    // Calculate total payment
    const totalPayment = monthlyPayment * numPayments;
    
    // Display results
    document.getElementById('monthlyPayment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('totalInterest').textContent = formatCurrency(totalInterest);
    document.getElementById('totalPayment').textContent = formatCurrency(totalPayment);
    document.getElementById('principalInterest').textContent = formatCurrency(principalInterest);
    document.getElementById('taxMonthly').textContent = formatCurrency(monthlyTax);
    document.getElementById('insuranceMonthly').textContent = formatCurrency(monthlyInsurance);
    
    document.getElementById('mortgageResults').style.display = 'block';
}

// Income Tax Calculator (US Federal Tax Brackets 2024)
function calculateTax() {
    const annualIncome = parseFloat(document.getElementById('annualIncome').value);
    const filingStatus = document.getElementById('filingStatus').value;
    const deductions = parseFloat(document.getElementById('deductions').value);
    const taxCredits = parseFloat(document.getElementById('taxCredits').value);
    
    // Tax brackets for 2024 (simplified)
    const brackets = {
        single: [
            { min: 0, max: 11000, rate: 0.10 },
            { min: 11000, max: 44725, rate: 0.12 },
            { min: 44725, max: 95375, rate: 0.22 },
            { min: 95375, max: 182100, rate: 0.24 },
            { min: 182100, max: 231250, rate: 0.32 },
            { min: 231250, max: 578125, rate: 0.35 },
            { min: 578125, max: Infinity, rate: 0.37 }
        ],
        married: [
            { min: 0, max: 22000, rate: 0.10 },
            { min: 22000, max: 89050, rate: 0.12 },
            { min: 89050, max: 190750, rate: 0.22 },
            { min: 190750, max: 364200, rate: 0.24 },
            { min: 364200, max: 462500, rate: 0.32 },
            { min: 462500, max: 693750, rate: 0.35 },
            { min: 693750, max: Infinity, rate: 0.37 }
        ],
        'married-separate': [
            { min: 0, max: 11000, rate: 0.10 },
            { min: 11000, max: 44525, rate: 0.12 },
            { min: 44525, max: 95375, rate: 0.22 },
            { min: 95375, max: 182100, rate: 0.24 },
            { min: 182100, max: 231250, rate: 0.32 },
            { min: 231250, max: 346875, rate: 0.35 },
            { min: 346875, max: Infinity, rate: 0.37 }
        ],
        head: [
            { min: 0, max: 15700, rate: 0.10 },
            { min: 15700, max: 59850, rate: 0.12 },
            { min: 59850, max: 95350, rate: 0.22 },
            { min: 95350, max: 182100, rate: 0.24 },
            { min: 182100, max: 231250, rate: 0.32 },
            { min: 231250, max: 578100, rate: 0.35 },
            { min: 578100, max: Infinity, rate: 0.37 }
        ]
    };
    
    // Calculate taxable income
    const taxableIncome = Math.max(0, annualIncome - deductions);
    
    // Calculate tax based on brackets
    let totalTax = 0;
    const selectedBrackets = brackets[filingStatus];
    
    for (let i = 0; i < selectedBrackets.length; i++) {
        const bracket = selectedBrackets[i];
        if (taxableIncome > bracket.min) {
            const taxableInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
            totalTax += taxableInBracket * bracket.rate;
        }
    }
    
    // Apply tax credits
    totalTax = Math.max(0, totalTax - taxCredits);
    
    // Calculate effective tax rate
    const effectiveTaxRate = (totalTax / annualIncome) * 100;
    
    // Calculate after-tax income
    const afterTaxIncome = annualIncome - totalTax;
    
    // Display results
    document.getElementById('totalTax').textContent = formatCurrency(totalTax);
    document.getElementById('effectiveTaxRate').textContent = formatPercent(effectiveTaxRate);
    document.getElementById('afterTaxIncome').textContent = formatCurrency(afterTaxIncome);
    
    document.getElementById('taxResults').style.display = 'block';
}

// Personal Loan Calculator
function calculateLoan() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const loanTermMonths = parseFloat(document.getElementById('loanTermMonths').value);
    const loanInterestRate = parseFloat(document.getElementById('loanInterestRate').value);
    const originationFee = parseFloat(document.getElementById('originationFee').value);
    
    // Calculate monthly interest rate
    const monthlyRate = (loanInterestRate / 100) / 12;
    
    // Calculate monthly payment using loan amortization formula
    const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTermMonths)) / 
                          (Math.pow(1 + monthlyRate, loanTermMonths) - 1);
    
    // Calculate total payment
    const totalPaid = monthlyPayment * loanTermMonths;
    
    // Calculate total interest
    const totalInterest = totalPaid - loanAmount;
    
    // Calculate origination fee amount
    const feeAmount = loanAmount * (originationFee / 100);
    
    // Calculate total cost including fees
    const totalCost = totalPaid + feeAmount;
    
    // Calculate APR (simplified)
    const apr = ((totalInterest + feeAmount) / loanAmount / (loanTermMonths / 12)) * 100;
    
    // Display results
    document.getElementById('loanMonthlyPayment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('loanTotalInterest').textContent = formatCurrency(totalInterest);
    document.getElementById('loanTotalCost').textContent = formatCurrency(totalCost);
    document.getElementById('feeAmount').textContent = formatCurrency(feeAmount);
    document.getElementById('aprRate').textContent = formatPercent(apr);
    
    document.getElementById('loanResults').style.display = 'block';
}

// Retirement Planning Calculator
function calculateRetirement() {
    const currentAge = parseFloat(document.getElementById('currentAge').value);
    const retirementAge = parseFloat(document.getElementById('retirementAge').value);
    const currentSavings = parseFloat(document.getElementById('currentSavings').value);
    const monthlyContribution = parseFloat(document.getElementById('monthlyContribution').value);
    const returnRate = parseFloat(document.getElementById('returnRate').value);
    const inflationRate = parseFloat(document.getElementById('inflationRate').value);
    
    // Calculate years to retirement
    const yearsToRetirement = retirementAge - currentAge;
    
    // Calculate monthly rate of return
    const monthlyReturnRate = (returnRate / 100) / 12;
    
    // Calculate number of months
    const months = yearsToRetirement * 12;
    
    // Calculate future value of current savings
    const futureValueCurrentSavings = currentSavings * Math.pow(1 + monthlyReturnRate, months);
    
    // Calculate future value of monthly contributions (annuity)
    const futureValueContributions = monthlyContribution * 
        ((Math.pow(1 + monthlyReturnRate, months) - 1) / monthlyReturnRate);
    
    // Calculate total retirement savings
    const totalSavings = futureValueCurrentSavings + futureValueContributions;
    
    // Calculate total contributions
    const totalContributions = currentSavings + (monthlyContribution * months);
    
    // Calculate investment growth
    const investmentGrowth = totalSavings - totalContributions;
    
    // Calculate inflation-adjusted value
    const inflationAdjusted = totalSavings / Math.pow(1 + (inflationRate / 100), yearsToRetirement);
    
    // Display results
    document.getElementById('retirementSavings').textContent = formatCurrency(totalSavings);
    document.getElementById('totalContributions').textContent = formatCurrency(totalContributions);
    document.getElementById('investmentGrowth').textContent = formatCurrency(investmentGrowth);
    document.getElementById('yearsToRetirement').textContent = formatNumber(yearsToRetirement) + ' years';
    document.getElementById('inflationAdjusted').textContent = formatCurrency(inflationAdjusted);
    
    document.getElementById('retirementResults').style.display = 'block';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Language toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // Auto-calculate on input change (optional - adds interactivity)
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Add visual feedback
            this.style.borderColor = '#667eea';
            setTimeout(() => {
                this.style.borderColor = '';
            }, 300);
        });
    });
});
