// --- DOM Elements ---
const notificationContainer = document.getElementById('notification-container');
const loadingSpinner = document.getElementById('loading-spinner');
const loginScreen = document.getElementById('login-screen');
const appScreen = document.getElementById('app-screen');
const startTrackingBtn = document.getElementById('start-tracking-btn');
const userInfoDiv = document.getElementById('user-info');
const monthSelector = document.getElementById('month-selector');
const budgetForm = document.getElementById('budget-form');
const budgetInput = document.getElementById('budget-input');
const totalBudgetEl = document.getElementById('total-budget');
const totalSpentEl = document.getElementById('total-spent');
const remainingBudgetEl = document.getElementById('remaining-budget');
const expenseForm = document.getElementById('expense-form');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategorySelect = document.getElementById('expense-category');
const expenseDueDateInput = document.getElementById('expense-due-date');
const upcomingList = document.getElementById('upcoming-expenses-list');
const paidList = document.getElementById('paid-expenses-list');
const noUpcomingMsg = document.getElementById('no-upcoming');
const noPaidMsg = document.getElementById('no-paid');
const upcomingTitleEl = document.getElementById('upcoming-expenses-title');
const paidTitleEl = document.getElementById('paid-expenses-title');
const notesForm = document.getElementById('notes-form');
const noteInput = document.getElementById('note-input');
const notesList = document.getElementById('notes-list');
const noNotesMsg = document.getElementById('no-notes');
const chartCanvas = document.getElementById('expense-chart');
const chartTitleEl = document.getElementById('chart-title');
// Global Variables
let selectedYearMonth = '';
let expenseChart = null;
let currentBudget = 0;
let currentExpenses = [];
let currentNotes = [];
// Category Icons
const categoryIcons = {
    Shopping: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-amber-700"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    Bills: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-orange-700"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    Food: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-yellow-700"><path d="M3 21h18M7 21V11c0-2.2 1.8-4 4-4h2c2.2 0 4 1.8 4 4v10M7 7c0-2.2 1.8-4 4-4s4 1.8 4 4"/><path d="M12 11v10"/></svg>`,
    Groceries: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-green-700"><path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.6-7.4"/><path d="m9 11 1 9"/><path d="M4.5 15.5h15"/></svg>`,
    Entertainment: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-red-700"><path d="m12 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z"/><path d="M20 3h-2"/><path d="M22 5v-2"/><path d="m2.5 15.5 1.5 1.5"/><path d="M20 21h2"/><path d="M22 19v2"/><path d="m15.5 2.5 1.5-1.5"/><path d="m4 3h2"/><path d="M2 5V3"/><path d="M4 21H2"/><path d="M2 19v-2"/></svg>`,
    Transport: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-teal-700"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v1"/><path d="M16 17H5c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h8c.7 0 1.3.3 1.8.7l1.9 1.9c.5.4.9 1.1 1.3 1.9.4.8 2.2 1.9 2.2 1.9V17Z"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
    Health: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-lime-700"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 11h4v4"/></svg>`,
    Education: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-indigo-700"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    Hangouts: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-pink-700"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,
    Other: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-gray-600"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
};
// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
    
    notification.className = `${bgColor} text-white px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full opacity-0`;
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    notificationContainer.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('translate-x-full', 'opacity-0');
    }, 100);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.add('translate-x-full', 'opacity-0');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount || 0);
}
function setInitialMonth() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    selectedYearMonth = `${year}-${month}`;
    monthSelector.value = selectedYearMonth;
}
function getRelativeDueDate(dueDateString) {
    const now = new Date();
    const dueDate = new Date(dueDateString);
    const diffTime = dueDate.getTime() - now.getTime();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDay = new Date(dueDateString);
    dueDay.setHours(0, 0, 0, 0);
    
    const dayDiff = Math.round((dueDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const timeFormat = { hour: '2-digit', minute: '2-digit' };
    if (diffTime < 0) {
        return `<span class="text-red-500 font-semibold">Overdue</span>`;
    }
    if (dayDiff === 0) {
        return `Due <span class="font-semibold text-orange-500">today</span> at ${dueDate.toLocaleTimeString([], timeFormat)}`;
    }
    if (dayDiff === 1) {
        return `Due <span class="font-semibold text-yellow-500">tomorrow</span> at ${dueDate.toLocaleTimeString([], timeFormat)}`;
    }
    if (dayDiff > 1 && dayDiff <= 7) {
        return `Due in <span class="font-semibold text-cyan-600">${dayDiff} days</span> (${dueDate.toLocaleDateString([], { weekday: 'short' })})`;
    }
    return `Due: ${dueDate.toLocaleDateString()} ${dueDate.toLocaleTimeString([], timeFormat)}`;
}
// LocalStorage Functions
function getBudgetKey(yearMonth) {
    return `budget_${yearMonth}`;
}
function getExpensesKey(yearMonth) {
    return `expenses_${yearMonth}`;
}
function getNotesKey(yearMonth) {
    return `notes_${yearMonth}`;
}
function loadBudget(yearMonth) {
    const budget = localStorage.getItem(getBudgetKey(yearMonth));
    return budget ? parseFloat(budget) : 0;
}
function saveBudget(yearMonth, amount) {
    localStorage.setItem(getBudgetKey(yearMonth), amount.toString());
}
function loadExpenses(yearMonth) {
    const expenses = localStorage.getItem(getExpensesKey(yearMonth));
    return expenses ? JSON.parse(expenses) : [];
}
function saveExpenses(yearMonth, expenses) {
    localStorage.setItem(getExpensesKey(yearMonth), JSON.stringify(expenses));
}
function loadNotes(yearMonth) {
    const notes = localStorage.getItem(getNotesKey(yearMonth));
    return notes ? JSON.parse(notes) : [];
}
function saveNotes(yearMonth, notes) {
    localStorage.setItem(getNotesKey(yearMonth), JSON.stringify(notes));
}
// Chart Functions
function initializeChart() {
    const ctx = chartCanvas.getContext('2d');
    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    '#92400e', '#ea580c', '#eab308', '#65a30d', '#059669',
                    '#0891b2', '#2563eb', '#7c3aed', '#c2410c', '#6b7280'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}
function updateChart(expenses) {
    const categoryTotals = {};
    expenses.filter(expense => expense.paid).forEach(expense => {
        categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
    
    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);
    
    if (categories.length === 0) {
        expenseChart.data.labels = ['No expenses yet'];
        expenseChart.data.datasets[0].data = [1];
        expenseChart.data.datasets[0].backgroundColor = ['#e5e7eb'];
    } else {
        expenseChart.data.labels = categories;
        expenseChart.data.datasets[0].data = amounts;
        expenseChart.data.datasets[0].backgroundColor = [
            '#92400e', '#ea580c', '#eab308', '#65a30d', '#059669',
            '#0891b2', '#2563eb', '#7c3aed', '#c2410c', '#6b7280'
        ];
    }
    
    expenseChart.update();
}
// UI Update Functions
function updateBudgetDisplay() {
    const totalSpent = currentExpenses.filter(expense => expense.paid)
        .reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = currentBudget - totalSpent;
    
    totalBudgetEl.textContent = formatCurrency(currentBudget);
    totalSpentEl.textContent = formatCurrency(totalSpent);
    remainingBudgetEl.textContent = formatCurrency(remaining);
    
    // Update colors based on remaining budget
    if (remaining < 0) {
        remainingBudgetEl.className = 'text-4xl font-bold text-red-600';
    } else if (remaining < currentBudget * 0.2) {
        remainingBudgetEl.className = 'text-4xl font-bold text-yellow-600';
    } else {
        remainingBudgetEl.className = 'text-4xl font-bold text-green-600';
    }
}
function updateExpenseLists() {
    const now = new Date();
    const upcoming = currentExpenses.filter(expense => !expense.paid && new Date(expense.dueDate) >= now);
    const paid = currentExpenses.filter(expense => expense.paid);
    
    // Update upcoming expenses
    if (upcoming.length === 0) {
        upcomingList.innerHTML = '<p id="no-upcoming" class="text-gray-500 text-center py-4 subtitle">No upcoming expenses planned.</p>';
    } else {
        upcomingList.innerHTML = upcoming.map(expense => `
            <div class="flex items-start justify-between p-4 bg-gray-50 rounded-lg border-l-4 border-amber-500">
                <div class="flex items-start gap-3 flex-grow">
                    <div class="flex-shrink-0">${categoryIcons[expense.category] || categoryIcons.Other}</div>
                    <div class="flex-grow">
                        <h4 class="font-semibold text-gray-900">${expense.name}</h4>
                        <p class="text-sm text-gray-600">${expense.category}</p>
                        <p class="text-sm text-gray-500">${getRelativeDueDate(expense.dueDate)}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-amber-900">${formatCurrency(expense.amount)}</p>
                    </div>
                </div>
                <button onclick="markExpenseAsPaid('${expense.id}')" class="ml-3 p-2 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none"><path d="M20 6 9 17l-5-5"/></svg>
                </button>
            </div>
        `).join('');
    }
    
    // Update paid expenses
    if (paid.length === 0) {
        paidList.innerHTML = '<p id="no-paid" class="text-gray-500 text-center py-4 subtitle">No paid expenses yet.</p>';
    } else {
        paidList.innerHTML = paid.map(expense => `
            <div class="flex items-start justify-between p-4 bg-gray-50 rounded-lg border-l-4 border-green-500">
                <div class="flex items-start gap-3 flex-grow">
                    <div class="flex-shrink-0">${categoryIcons[expense.category] || categoryIcons.Other}</div>
                    <div class="flex-grow">
                        <h4 class="font-semibold text-gray-900">${expense.name}</h4>
                        <p class="text-sm text-gray-600">${expense.category}</p>
                        <p class="text-sm text-green-600">Paid on ${new Date(expense.paidDate).toLocaleDateString()}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-green-700">${formatCurrency(expense.amount)}</p>
                    </div>
                </div>
                <button onclick="deleteExpense('${expense.id}')" class="ml-3 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }
    
    // Update titles with counts
    upcomingTitleEl.textContent = `Upcoming Planned Expenses (${upcoming.length})`;
    paidTitleEl.textContent = `Paid Expenses History (${paid.length})`;
}
function updateNotesList() {
    if (currentNotes.length === 0) {
        notesList.innerHTML = '<p id="no-notes" class="text-gray-500 text-center py-4 subtitle">No important notes for this month.</p>';
    } else {
        notesList.innerHTML = currentNotes.map(note => `
            <div class="flex items-start justify-between p-3 bg-blue-50 rounded-lg border-l-4 border-sky-500">
                <div class="flex-grow">
                    <p class="text-gray-800">${note.text}</p>
                    <p class="text-xs text-gray-500 mt-1">Added on ${new Date(note.createdAt).toLocaleDateString()}</p>
                </div>
                <button onclick="deleteNote('${note.id}')" class="ml-3 p-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }
}
// Data Functions
function loadMonthData(yearMonth) {
    currentBudget = loadBudget(yearMonth);
    currentExpenses = loadExpenses(yearMonth);
    currentNotes = loadNotes(yearMonth);
    
    budgetInput.value = currentBudget || '';
    
    updateBudgetDisplay();
    updateExpenseLists();
    updateNotesList();
    updateChart(currentExpenses);
    
    chartTitleEl.textContent = `Category Spending for ${new Date(yearMonth + '-01').toLocaleDateString([], { month: 'long', year: 'numeric' })}`;
}
function markExpenseAsPaid(expenseId) {
    const expense = currentExpenses.find(exp => exp.id === expenseId);
    if (expense) {
        expense.paid = true;
        expense.paidDate = new Date().toISOString();
        saveExpenses(selectedYearMonth, currentExpenses);
        
        updateBudgetDisplay();
        updateExpenseLists();
        updateChart(currentExpenses);
        
        showNotification(`"${expense.name}" marked as paid!`, 'success');
    }
}
function deleteExpense(expenseId) {
    if (confirm('Are you sure you want to delete this expense?')) {
        currentExpenses = currentExpenses.filter(exp => exp.id !== expenseId);
        saveExpenses(selectedYearMonth, currentExpenses);
        
        updateBudgetDisplay();
        updateExpenseLists();
        updateChart(currentExpenses);
        
        showNotification('Expense deleted successfully!', 'success');
    }
}
function deleteNote(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        currentNotes = currentNotes.filter(note => note.id !== noteId);
        saveNotes(selectedYearMonth, currentNotes);
        updateNotesList();
        showNotification('Note deleted successfully!', 'success');
    }
}
// Event Listeners
function initializeAppScreen() {
    loginScreen.classList.add('hidden');
    appScreen.classList.remove('hidden');
    setInitialMonth();
    initializeChart();
    loadMonthData(selectedYearMonth);
    loadingSpinner.classList.add('opacity-0', 'pointer-events-none');
}
// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Start tracking button
    startTrackingBtn.addEventListener('click', initializeAppScreen);
    
    // Month selector
    monthSelector.addEventListener('change', function() {
        selectedYearMonth = this.value;
        loadMonthData(selectedYearMonth);
    });
    
    // Budget form
    budgetForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const amount = parseFloat(budgetInput.value);
        if (amount >= 0) {
            currentBudget = amount;
            saveBudget(selectedYearMonth, amount);
            updateBudgetDisplay();
            showNotification(`Budget set to ${formatCurrency(amount)} for ${new Date(selectedYearMonth + '-01').toLocaleDateString([], { month: 'long', year: 'numeric' })}`, 'success');
        }
    });
    
    // Expense form
    expenseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const expense = {
            id: Date.now().toString(),
            name: expenseNameInput.value.trim(),
            amount: parseFloat(expenseAmountInput.value),
            category: expenseCategorySelect.value,
            dueDate: expenseDueDateInput.value,
            paid: false,
            createdAt: new Date().toISOString()
        };
        
        currentExpenses.push(expense);
        saveExpenses(selectedYearMonth, currentExpenses);
        
        updateBudgetDisplay();
        updateExpenseLists();
        updateChart(currentExpenses);
        
        expenseForm.reset();
        showNotification(`Expense "${expense.name}" added successfully!`, 'success');
    });
    
    // Notes form
    notesForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const note = {
            id: Date.now().toString(),
            text: noteInput.value.trim(),
            createdAt: new Date().toISOString()
        };
        
        currentNotes.push(note);
        saveNotes(selectedYearMonth, currentNotes);
        updateNotesList();
        
        noteInput.value = '';
        showNotification('Note added successfully!', 'success');
    });
    
    // Hide loading spinner after page load
    setTimeout(() => {
        loadingSpinner.classList.add('opacity-0', 'pointer-events-none');
    }, 1000);
});
// Global functions for inline event handlers
window.markExpenseAsPaid = markExpenseAsPaid;
window.deleteExpense = deleteExpense;
window.deleteNote = deleteNote;
