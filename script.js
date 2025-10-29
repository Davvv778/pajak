// Global Variables
let currentPage = 'login';
let currentTax = null;
let paymentTimer = null;
let countdownInterval = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 2000);

    // Set current month for tax period
    const today = new Date();
    const currentMonth = today.toISOString().slice(0, 7);
    const taxPeriodInput = document.getElementById('taxPeriod');
    if (taxPeriodInput) {
        taxPeriodInput.value = currentMonth;
    }

    // Initialize features safely
    try {
        initializePasswordStrength();
        initializeTooltips();
        initializeSmoothScroll();
        initializeCountdowns();
        initializeEventListeners();
        console.log('App initialized successfully');
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});

// Initialize Event Listeners
function initializeEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }

    // Tax calculation form
    const taxCalcForm = document.getElementById('taxCalcForm');
    if (taxCalcForm) {
        taxCalcForm.addEventListener('submit', handleTaxCalculation);
    }

    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', handleNavigation);
    });

    // Toggle password buttons
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.addEventListener('click', togglePasswordVisibility);
    });

    // Payment method radios
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', handlePaymentMethodChange);
    });

    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.notification-bell') && !e.target.closest('.notification-dropdown')) {
            const notificationDropdown = document.getElementById('notificationDropdown');
            if (notificationDropdown) notificationDropdown.classList.remove('show');
        }
        if (!e.target.closest('.user-profile') && !e.target.closest('.user-menu-dropdown')) {
            const userMenuDropdown = document.getElementById('userMenuDropdown');
            if (userMenuDropdown) userMenuDropdown.classList.remove('show');
        }
    });

    // Sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleSidebar);
    }

    // Select all checkbox in reports
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', handleSelectAll);
    }

    // View toggle buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            setView(this.classList.contains('active') ? 'table' : 'card');
        });
    });

    // NPWP formatting
    const npwpInput = document.getElementById('regNpwp');
    if (npwpInput) {
        npwpInput.addEventListener('input', formatNPWP);
    }
}

// Page Management
function showPage(pageId) {
    try {
        // Hide all pages with animation
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
            page.classList.add('animate__animated', 'animate__fadeOut');
        });

        // Show selected page
        setTimeout(() => {
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.remove('animate__fadeOut');
                targetPage.classList.add('active', 'animate__fadeIn');
                currentPage = pageId;

                // Initialize page-specific features
                initializePage(pageId);
            }
        }, 300);
    } catch (error) {
        console.error('Error showing page:', error);
        showToast('Terjadi kesalahan saat memuat halaman', 'error');
    }
}

function initializePage(pageId) {
    try {
        switch(pageId) {
            case 'mainApp':
                initializeDashboard();
                break;
            case 'dashboard':
                animateDashboardElements();
                break;
            case 'taxCalculation':
                resetCalculator();
                break;
            case 'payment':
                startPaymentTimer();
                break;
            case 'reports':
                initializeReportsTable();
                break;
        }
    } catch (error) {
        console.error('Error initializing page:', error);
    }
}

// Form Handlers
function handleLogin(e) {
    e.preventDefault();
    
    const btn = e.target.querySelector('button[type="submit"]');
    const btnLoader = btn?.querySelector('.btn-loader');
    const btnText = btn?.querySelector('span');
    
    if (btn && btnLoader && btnText) {
        // Show loading
        btn.disabled = true;
        btnLoader.style.display = 'block';
        btnText.style.display = 'none';
        
        // Get form values
        const username = document.getElementById('username')?.value;
        const password = document.getElementById('password')?.value;
        
        // Simulate login process
        setTimeout(() => {
            if (username && password) {
                showPage('mainApp');
                showToast('Login berhasil! Selamat datang di ePajak', 'success');
                initializeDashboard();
            } else {
                showToast('Username atau password salah!', 'error');
            }
            
            // Hide loading
            btn.disabled = false;
            btnLoader.style.display = 'none';
            btnText.style.display = 'inline';
        }, 1500);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const btn = e.target.querySelector('button[type="submit"]');
    const btnLoader = btn?.querySelector('.btn-loader');
    const btnText = btn?.querySelector('span');
    
    if (btn && btnLoader && btnText) {
        // Show loading
        btn.disabled = true;
        btnLoader.style.display = 'block';
        btnText.style.display = 'none';
        
        // Validate passwords
        const password = document.getElementById('regPassword')?.value;
        const confirmPassword = document.getElementById('regConfirmPassword')?.value;
        
        if (password !== confirmPassword) {
            showToast('Password tidak cocok!', 'error');
            btn.disabled = false;
            btnLoader.style.display = 'none';
            btnText.style.display = 'inline';
            return;
        }
        
        // Simulate registration
        setTimeout(() => {
            showToast('Registrasi berhasil! Silakan login', 'success');
            showLogin();
            
            // Hide loading
            btn.disabled = false;
            btnLoader.style.display = 'none';
            btnText.style.display = 'inline';
        }, 1500);
    }
}

function handleForgotPassword(e) {
    e.preventDefault();
    showToast('Link reset password telah dikirim ke email Anda!', 'success');
    closeModal('forgotPasswordModal');
}

function handleTaxCalculation(e) {
    e.preventDefault();
    
    const grossIncome = parseFloat(document.getElementById('grossIncome')?.value) || 0;
    const ptkp = parseFloat(document.getElementById('ptkp')?.value) || 0;
    const jobExpense = parseFloat(document.getElementById('jobExpense')?.value) || 0;
    const insurance = parseFloat(document.getElementById('insurance')?.value) || 0;
    const otherIncome = parseFloat(document.getElementById('otherIncome')?.value) || 0;
    
    // Calculate tax
    const expenseAmount = grossIncome * (jobExpense / 100);
    const netIncome = grossIncome - expenseAmount - insurance + otherIncome;
    const taxableIncome = Math.max(0, netIncome - (ptkp / 12));
    
    // Progressive tax calculation
    let tax = 0;
    if (taxableIncome <= 5000000) {
        tax = taxableIncome * 0.05;
    } else if (taxableIncome <= 10000000) {
        tax = 5000000 * 0.05 + (taxableIncome - 5000000) * 0.15;
    } else {
        tax = 5000000 * 0.05 + 5000000 * 0.15 + (taxableIncome - 10000000) * 0.25;
    }
    
    const pkp = Math.max(0, netIncome - (ptkp / 12));
    const takeHome = netIncome - tax;
    
    // Update result elements safely
    updateElement('resultGross', 'Rp ' + grossIncome.toLocaleString('id-ID'));
    updateElement('resultNet', 'Rp ' + netIncome.toLocaleString('id-ID'));
    updateElement('resultPKP', 'Rp ' + pkp.toLocaleString('id-ID'));
    updateElement('resultTax', 'Rp ' + tax.toLocaleString('id-ID'));
    updateElement('resultMonthlyTax', 'Rp ' + tax.toLocaleString('id-ID'));
    updateElement('resultTakeHome', 'Rp ' + takeHome.toLocaleString('id-ID'));
    
    // Update breakdown
    updateElement('breakdownGross', 'Rp ' + grossIncome.toLocaleString('id-ID'));
    updateElement('breakdownExpense', '- Rp ' + expenseAmount.toLocaleString('id-ID'));
    updateElement('breakdownInsurance', '- Rp ' + insurance.toLocaleString('id-ID'));
    updateElement('breakdownNet', 'Rp ' + netIncome.toLocaleString('id-ID'));
    updateElement('breakdownPTKP', '- Rp ' + (ptkp / 12).toLocaleString('id-ID'));
    updateElement('breakdownPKP', 'Rp ' + pkp.toLocaleString('id-ID'));
    
    // Show result
    const taxResult = document.getElementById('taxResult');
    if (taxResult) {
        taxResult.style.display = 'block';
    }
    
    // Store for payment
    const taxTypeSelect = document.getElementById('taxType');
    const taxPeriodInput = document.getElementById('taxPeriod');
    
    window.currentTax = {
        type: taxTypeSelect?.options[taxTypeSelect.selectedIndex]?.text || 'PPh',
        period: taxPeriodInput?.value || new Date().toISOString().slice(0, 7),
        amount: tax
    };
    
    // Show step 3
    showCalcStep(3);
}

function handleProfileUpdate(e) {
    e.preventDefault();
    showToast('Profil berhasil diperbarui!', 'success');
}

// Navigation Handlers
function handleNavigation(e) {
    e.preventDefault();
    
    try {
        // Update active nav with animation
        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
        });
        this.classList.add('active');
        
        // Show corresponding page
        const pageName = this.dataset.page;
        showContentPage(pageName);
        
        // Update page title and breadcrumb
        updatePageInfo(pageName);
    } catch (error) {
        console.error('Navigation error:', error);
    }
}

function showContentPage(pageName) {
    try {
        // Hide all content pages
        document.querySelectorAll('.content-page').forEach(page => {
            page.classList.remove('active');
            page.classList.add('animate__animated', 'animate__fadeOut');
        });
        
        // Show selected page
        setTimeout(() => {
            const targetPage = document.getElementById(pageName);
            if (targetPage) {
                targetPage.classList.remove('animate__fadeOut');
                targetPage.classList.add('active', 'animate__fadeIn');
                
                // Initialize page features
                initializePage(pageName);
            }
        }, 300);
    } catch (error) {
        console.error('Error showing content page:', error);
    }
}

function updatePageInfo(pageName) {
    const titles = {
        dashboard: 'Dashboard',
        taxCalculation: 'Kalkulasi Pajak',
        payment: 'Pembayaran',
        reports: 'Laporan Pajak',
        history: 'Riwayat',
        efiling: 'e-Filing',
        billing: 'Tagihan',
        settings: 'Pengaturan',
        help: 'Bantuan',
        profile: 'Profil'
    };
    
    const pageTitle = document.getElementById('pageTitle');
    const breadcrumbPage = document.getElementById('breadcrumbPage');
    
    if (pageTitle) pageTitle.textContent = titles[pageName] || 'ePajak';
    if (breadcrumbPage) breadcrumbPage.textContent = titles[pageName] || 'ePajak';
}

// UI Functions
function togglePasswordVisibility() {
    try {
        const input = this.previousElementSibling;
        if (input && input.type === 'password') {
            input.type = 'text';
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        } else if (input) {
            input.type = 'password';
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        }
    } catch (error) {
        console.error('Error toggling password:', error);
    }
}

function toggleSidebar() {
    try {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('active');
        }
    } catch (error) {
        console.error('Error toggling sidebar:', error);
    }
}

function handlePaymentMethodChange() {
    try {
        updatePaymentDetails(this.value);
    } catch (error) {
        console.error('Error handling payment method change:', error);
    }
}

function handleSelectAll() {
    try {
        const checkboxes = document.querySelectorAll('.reports-table input[type="checkbox"]:not(#selectAll)');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
    } catch (error) {
        console.error('Error handling select all:', error);
    }
}

// Dashboard Functions
function initializeDashboard() {
    try {
        initializeMainChart();
        initializeMiniCharts();
        animateDashboardElements();
    } catch (error) {
        console.error('Error initializing dashboard:', error);
    }
}

function animateDashboardElements() {
    try {
        // Animate stat cards
        document.querySelectorAll('.stat-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('animate__animated', 'animate__fadeInUp');
        });
        
        // Animate numbers
        animateNumbers();
    } catch (error) {
        console.error('Error animating dashboard:', error);
    }
}

function animateNumbers() {
    try {
        document.querySelectorAll('.stat-value').forEach(element => {
            const finalValue = element.textContent;
            const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
            let currentValue = 0;
            const increment = numericValue / 50;
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    currentValue = numericValue;
                    clearInterval(timer);
                }
                element.textContent = 'Rp ' + Math.floor(currentValue).toLocaleString('id-ID');
            }, 20);
        });
    } catch (error) {
        console.error('Error animating numbers:', error);
    }
}

function initializeMainChart() {
    try {
        const ctx = document.getElementById('paymentChart');
        if (ctx && !ctx.chart) {
            ctx.chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'],
                    datasets: [{
                        label: 'Pembayaran Pajak',
                        data: [5000000, 5500000, 4800000, 6200000, 5800000, 5000000],
                        borderColor: '#1e40af',
                        backgroundColor: 'rgba(30, 64, 175, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return 'Rp ' + context.parsed.y.toLocaleString('id-ID');
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return 'Rp ' + (value / 1000000).toFixed(1) + 'M';
                                }
                            }
                        }
                    },
                    animation: {
                        duration: 2000,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error initializing main chart:', error);
    }
}

function initializeMiniCharts() {
    try {
        const ctx1 = document.getElementById('miniChart1');
        if (ctx1 && !ctx1.chart) {
            ctx1.chart = new Chart(ctx1, {
                type: 'line',
                data: {
                    labels: ['', '', '', '', '', ''],
                    datasets: [{
                        data: [30, 45, 35, 50, 40, 45],
                        borderColor: '#1e40af',
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: { enabled: false }
                    },
                    scales: {
                        x: { display: false },
                        y: { display: false }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error initializing mini charts:', error);
    }
}

// Tax Calculation Functions
function resetCalculator() {
    try {
        const form = document.getElementById('taxCalcForm');
        if (form) form.reset();
        
        const taxResult = document.getElementById('taxResult');
        if (taxResult) taxResult.style.display = 'none';
        
        showCalcStep(1);
    } catch (error) {
        console.error('Error resetting calculator:', error);
    }
}

function showCalcStep(step) {
    try {
        // Hide all steps
        document.querySelectorAll('.calc-step-content').forEach(content => {
            content.style.display = 'none';
        });
        
        // Show selected step
        const stepElement = document.getElementById(`calcStep${step}`);
        if (stepElement) {
            stepElement.style.display = 'block';
        }
        
        // Update step indicators
        document.querySelectorAll('.step').forEach((stepEl, index) => {
            stepEl.classList.remove('active');
            if (index < step) {
                stepEl.classList.add('active');
            }
        });
    } catch (error) {
        console.error('Error showing calc step:', error);
    }
}

function nextCalcStep(step) {
    try {
        // Validate current step
        if (step === 2) {
            const taxType = document.getElementById('taxType')?.value;
            const taxPeriod = document.getElementById('taxPeriod')?.value;
            if (!taxType || !taxPeriod) {
                showToast('Silakan lengkapi semua field', 'error');
                return;
            }
        } else if (step === 3) {
            const grossIncome = document.getElementById('grossIncome')?.value;
            if (!grossIncome || grossIncome <= 0) {
                showToast('Masukkan penghasilan yang valid', 'error');
                return;
            }
        }
        
        showCalcStep(step);
    } catch (error) {
        console.error('Error in next calc step:', error);
    }
}

function prevCalcStep(step) {
    showCalcStep(step);
}

function calculateLiveTax() {
    try {
        const grossIncome = parseFloat(document.getElementById('grossIncome')?.value) || 0;
        const jobExpense = parseFloat(document.getElementById('jobExpense')?.value) || 0;
        const insurance = parseFloat(document.getElementById('insurance')?.value) || 0;
        const otherIncome = parseFloat(document.getElementById('otherIncome')?.value) || 0;
        
        // Calculate
        const expenseAmount = grossIncome * (jobExpense / 100);
        const netIncome = grossIncome - expenseAmount - insurance + otherIncome;
        const estimatedTax = netIncome * 0.1; // Simplified calculation
        
        // Update preview
        updateElement('previewNet', 'Rp ' + netIncome.toLocaleString('id-ID'));
        updateElement('previewTax', 'Rp ' + estimatedTax.toLocaleString('id-ID'));
    } catch (error) {
        console.error('Error calculating live tax:', error);
    }
}

function proceedToPayment() {
    try {
        if (window.currentTax) {
            // Update payment page with calculated tax
            updateElement('paymentTaxType', window.currentTax.type);
            updateElement('paymentPeriod', formatPeriod(window.currentTax.period));
            updateElement('paymentTotal', 'Rp ' + window.currentTax.amount.toLocaleString('id-ID'));
            
            // Navigate to payment page
            const paymentNavItem = document.querySelector('[data-page="payment"]');
            if (paymentNavItem) {
                paymentNavItem.click();
            }
        }
    } catch (error) {
        console.error('Error proceeding to payment:', error);
        showToast('Terjadi kesalahan saat memproses pembayaran', 'error');
    }
}

function saveCalculation() {
    showToast('Perhitungan berhasil disimpan!', 'success');
}

function formatPeriod(period) {
    try {
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                       'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        const [year, month] = period.split('-');
        return months[parseInt(month) - 1] + ' ' + year;
    } catch (error) {
        console.error('Error formatting period:', error);
        return period;
    }
}

// Payment Functions
function startPaymentTimer() {
    try {
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
        
        let timeLeft = 23 * 3600 + 59 * 60 + 45; // 23:59:45 in seconds
        
        countdownInterval = setInterval(() => {
            const hours = Math.floor(timeLeft / 3600);
            const minutes = Math.floor((timeLeft % 3600) / 60);
            const seconds = timeLeft % 60;
            
            const timerElement = document.getElementById('paymentTimer');
            if (timerElement) {
                timerElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            timeLeft--;
            
            if (timeLeft < 0) {
                clearInterval(countdownInterval);
                showToast('Waktu pembayaran habis!', 'error');
            }
        }, 1000);
    } catch (error) {
        console.error('Error starting payment timer:', error);
    }
}

function updatePaymentDetails(method) {
    try {
        const vaDetails = document.getElementById('vaDetails');
        if (vaDetails) {
            if (method === 'bca' || method === 'mandiri' || method === 'bni') {
                vaDetails.style.display = 'block';
                updateVADetails(method);
            } else {
                vaDetails.style.display = 'none';
            }
        }
    } catch (error) {
        console.error('Error updating payment details:', error);
    }
}

function updateVADetails(bank) {
    try {
        const vaNumbers = {
            'bca': '8870123456789012',
            'mandiri': '8870123456789013',
            'bni': '8870123456789014'
        };
        
        const vaDisplay = document.querySelector('.va-display span');
        if (vaDisplay) {
            vaDisplay.textContent = vaNumbers[bank] || '8870123456789012';
        }
    } catch (error) {
        console.error('Error updating VA details:', error);
    }
}

function copyVA() {
    try {
        const vaDisplay = document.querySelector('.va-display span');
        if (vaDisplay) {
            const vaNumber = vaDisplay.textContent;
            navigator.clipboard.writeText(vaNumber).then(() => {
                showToast('Nomor VA berhasil disalin!', 'success');
            }).catch(() => {
                showToast('Gagal menyalin nomor VA', 'error');
            });
        }
    } catch (error) {
        console.error('Error copying VA:', error);
        showToast('Terjadi kesalahan saat menyalin VA', 'error');
    }
}

function changePaymentMethod() {
    try {
        const paymentMethods = document.querySelector('.payment-methods');
        if (paymentMethods) {
            paymentMethods.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error changing payment method:', error);
    }
}

function confirmPayment() {
    showToast('Memproses pembayaran...', 'info');
    
    // Simulate payment processing
    setTimeout(() => {
        showSuccessModal('Pembayaran berhasil! Bukti pembayaran telah dikirim ke email Anda.');
        
        // Reset to dashboard after delay
        setTimeout(() => {
            const dashboardNavItem = document.querySelector('[data-page="dashboard"]');
            if (dashboardNavItem) {
                dashboardNavItem.click();
            }
        }, 2000);
    }, 2000);
}

// Reports Functions
function initializeReportsTable() {
    try {
        const selectAll = document.getElementById('selectAll');
        if (selectAll) {
            selectAll.addEventListener('change', handleSelectAll);
        }
    } catch (error) {
        console.error('Error initializing reports table:', error);
    }
}

function setView(viewType) {
    try {
        const tableView = document.getElementById('tableView');
        const cardView = document.getElementById('cardView');
        const viewBtns = document.querySelectorAll('.view-btn');
        
        viewBtns.forEach(btn => btn.classList.remove('active'));
        
        if (viewType === 'table') {
            if (tableView) tableView.style.display = 'block';
            if (cardView) cardView.style.display = 'none';
            if (viewBtns[0]) viewBtns[0].classList.add('active');
        } else {
            if (tableView) tableView.style.display = 'none';
            if (cardView) cardView.style.display = 'grid';
            if (viewBtns[1]) viewBtns[1].classList.add('active');
        }
    } catch (error) {
        console.error('Error setting view:', error);
    }
}

function generateReport() {
    showToast('Mengunduh laporan...', 'info');
    
    // Simulate download
    setTimeout(() => {
        showToast('Laporan berhasil diunduh!', 'success');
    }, 1500);
}

function printReport() {
    try {
        window.print();
    } catch (error) {
        console.error('Error printing report:', error);
        showToast('Gagal mencetak laporan', 'error');
    }
}

function viewReport(reportId) {
    showToast(`Melihat laporan ${reportId}`, 'info');
}

function downloadReport(reportId) {
    showToast(`Mengunduh laporan ${reportId}...`, 'info');
    setTimeout(() => {
        showToast('Laporan berhasil diunduh!', 'success');
    }, 1500);
}

function shareReport(reportId) {
    try {
        if (navigator.share) {
            navigator.share({
                title: `Laporan Pajak ${reportId}`,
                text: `Lihat laporan pajak ${reportId}`,
                url: window.location.href
            });
        } else {
            showToast('Link laporan disalin!', 'success');
        }
    } catch (error) {
        console.error('Error sharing report:', error);
        showToast('Gagal membagikan laporan', 'error');
    }
}

function applyFilters() {
    showToast('Filter diterapkan', 'success');
    // Simulate filtering
    setTimeout(() => {
        showToast('Data berhasil difilter', 'success');
    }, 500);
}

function resetFilters() {
    try {
        const filterYear = document.getElementById('filterYear');
        const filterType = document.getElementById('filterType');
        const filterStatus = document.getElementById('filterStatus');
        
        if (filterYear) filterYear.value = '2024';
        if (filterType) filterType.value = 'all';
        if (filterStatus) filterStatus.value = 'all';
        
        showToast('Filter direset', 'info');
    } catch (error) {
        console.error('Error resetting filters:', error);
    }
}

// History Functions
function filterHistory() {
    showToast('Menerapkan filter...', 'info');
    setTimeout(() => {
        showToast('Riwayat berhasil difilter', 'success');
    }, 500);
}

function viewTransaction(transactionId) {
    showToast(`Melihat detail transaksi ${transactionId}`, 'info');
}

function downloadReceipt(transactionId) {
    showToast(`Mengunduh bukti transaksi ${transactionId}...`, 'info');
    setTimeout(() => {
        showToast('Bukti transaksi berhasil diunduh!', 'success');
    }, 1500);
}

function completePayment(transactionId) {
    showToast(`Konfirmasi pembayaran ${transactionId}...`, 'info');
    setTimeout(() => {
        showToast('Pembayaran berhasil dikonfirmasi!', 'success');
    }, 1500);
}

function exportHistory(format) {
    showToast(`Mengekspor riwayat ke format ${format.toUpperCase()}...`, 'info');
    setTimeout(() => {
        showToast(`Riwayat berhasil diekspor!`, 'success');
    }, 1500);
}

// e-Filing Functions
function nextWizardStep(step) {
    try {
        // Validate current step
        if (step === 2) {
            const sptType = document.querySelector('input[name="sptType"]:checked');
            if (!sptType) {
                showToast('Pilih jenis SPT terlebih dahulu', 'error');
                return;
            }
        }
        
        // Update wizard steps
        document.querySelectorAll('.wizard-step').forEach((stepEl, index) => {
            stepEl.classList.remove('active');
            if (index < step - 1) {
                stepEl.classList.add('active');
            }
        });
        
        // Show corresponding panel
        document.querySelectorAll('.wizard-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        const targetPanel = document.getElementById(`wizardContent${step}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    } catch (error) {
        console.error('Error in wizard step:', error);
    }
}

function prevWizardStep(step) {
    nextWizardStep(step);
}

function submitSPT() {
    try {
        const declaration = document.querySelector('.declaration input[type="checkbox"]');
        if (!declaration || !declaration.checked) {
            showToast('Anda harus menyetujui deklarasi', 'error');
            return;
        }
        
        showToast('Mengirim SPT...', 'info');
        setTimeout(() => {
            showSuccessModal('SPT berhasil dikirim! Nomor Bukti Penyampaian: 1234567890123456789');
        }, 2000);
    } catch (error) {
        console.error('Error submitting SPT:', error);
        showToast('Gagal mengirim SPT', 'error');
    }
}

// File Upload Functions
function handleDrop(e) {
    try {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        handleFiles(files);
    } catch (error) {
        console.error('Error handling drop:', error);
    }
}

function handleDragOver(e) {
    try {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    } catch (error) {
        console.error('Error handling drag over:', error);
    }
}

function handleFileSelect(e) {
    try {
        const files = e.target.files;
        handleFiles(files);
    } catch (error) {
        console.error('Error handling file select:', error);
    }
}

function handleFiles(files) {
    try {
        const fileList = document.querySelector('.file-list');
        if (!fileList) return;
        
        Array.from(files).forEach(file => {
            if (file.size > 5 * 1024 * 1024) {
                showToast(`File ${file.name} terlalu besar (max 5MB)`, 'error');
                return;
            }
            
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="fas fa-file-pdf"></i>
                <div class="file-info">
                    <span>${file.name}</span>
                    <small>${(file.size / 1024 / 1024).toFixed(2)} MB</small>
                </div>
                <button class="btn-icon" onclick="removeFile(this)">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            fileList.appendChild(fileItem);
        });
        
        showToast('File berhasil diunggah', 'success');
    } catch (error) {
        console.error('Error handling files:', error);
        showToast('Gagal mengunggah file', 'error');
    }
}

function removeFile(button) {
    try {
        button.parentElement.remove();
        showToast('File dihapus', 'info');
    } catch (error) {
        console.error('Error removing file:', error);
    }
}

// Billing Functions
function payAllBills() {
    showToast('Memproses pembayaran semua tagihan...', 'info');
    setTimeout(() => {
        showSuccessModal('Semua tagihan berhasil dibayar!');
    }, 2000);
}

function payBill(billId) {
    showToast(`Memproses pembayaran tagihan ${billId}...`, 'info');
    setTimeout(() => {
        showSuccessModal('Tagihan berhasil dibayar!');
    }, 2000);
}

// Settings Functions
function toggleTheme() {
    try {
        document.body.classList.toggle('dark-theme');
        showToast('Tema berhasil diubah', 'success');
    } catch (error) {
        console.error('Error toggling theme:', error);
    }
}

// Help Functions
function toggleFAQ(button) {
    try {
        const answer = button.nextElementSibling;
        const icon = button.querySelector('i');
        
        if (answer && icon) {
            answer.classList.toggle('show');
            button.classList.toggle('active');
            
            if (answer.classList.contains('show')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        }
    } catch (error) {
        console.error('Error toggling FAQ:', error);
    }
}

// Profile Functions
function editProfile() {
    showToast('Mode edit profil diaktifkan', 'info');
}

function changeAvatar() {
    showToast('Fitur penggantian foto akan segera hadir', 'info');
}

// Quick Actions
function showTaxCalculation() {
    const navItem = document.querySelector('[data-page="taxCalculation"]');
    if (navItem) navItem.click();
}

function showPayment() {
    const navItem = document.querySelector('[data-page="payment"]');
    if (navItem) navItem.click();
}

function showEFiling() {
    const navItem = document.querySelector('[data-page="efiling"]');
    if (navItem) navItem.click();
}

function showReports() {
    const navItem = document.querySelector('[data-page="reports"]');
    if (navItem) navItem.click();
}

function showAllBills() {
    const navItem = document.querySelector('[data-page="billing"]');
    if (navItem) navItem.click();
}

function showAllNotifications() {
    showToast('Menampilkan semua notifikasi', 'info');
}

function viewNotification(notificationId) {
    showToast(`Melihat notifikasi ${notificationId}`, 'info');
    // Mark as read
    const notificationItem = document.querySelector('.notification-item.unread');
    if (notificationItem) {
        notificationItem.classList.remove('unread');
    }
}

// Header Actions
function showNotifications() {
    try {
        const dropdown = document.getElementById('notificationDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
        
        // Close other dropdowns
        const userMenuDropdown = document.getElementById('userMenuDropdown');
        if (userMenuDropdown) {
            userMenuDropdown.classList.remove('show');
        }
    } catch (error) {
        console.error('Error showing notifications:', error);
    }
}

function toggleUserMenu() {
    try {
        const dropdown = document.getElementById('userMenuDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
        
        // Close other dropdowns
        const notificationDropdown = document.getElementById('notificationDropdown');
        if (notificationDropdown) {
            notificationDropdown.classList.remove('show');
        }
    } catch (error) {
        console.error('Error toggling user menu:', error);
    }
}

// Navigation Functions
function showProfile() {
    const navItem = document.querySelector('[data-page="profile"]');
    if (navItem) {
        navItem.click();
    }
    const userMenuDropdown = document.getElementById('userMenuDropdown');
    if (userMenuDropdown) {
        userMenuDropdown.classList.remove('show');
    }
}

function showSettings() {
    const navItem = document.querySelector('[data-page="settings"]');
    if (navItem) {
        navItem.click();
    }
    const userMenuDropdown = document.getElementById('userMenuDropdown');
    if (userMenuDropdown) {
        userMenuDropdown.classList.remove('show');
    }
}

function showHelp() {
    const navItem = document.querySelector('[data-page="help"]');
    if (navItem) {
        navItem.click();
    }
    const userMenuDropdown = document.getElementById('userMenuDropdown');
    if (userMenuDropdown) {
        userMenuDropdown.classList.remove('show');
    }
}

// Modal Functions
function showModal(modalId) {
    try {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    } catch (error) {
        console.error('Error showing modal:', error);
    }
}

function closeModal(modalId) {
    try {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    } catch (error) {
        console.error('Error closing modal:', error);
    }
}

function showSuccessModal(message) {
    try {
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.textContent = message;
        }
        showModal('successModal');
    } catch (error) {
        console.error('Error showing success modal:', error);
    }
}

function showForgotPassword() {
    showModal('forgotPasswordModal');
}

function showTerms() {
    showModal('termsModal');
}

// Toast Notification
function showToast(message, type = 'success') {
    try {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        const toastIcon = toast?.querySelector('i');
        
        if (!toast || !toastMessage || !toastIcon) {
            console.error('Toast elements not found');
            return;
        }
        
        // Set message
        toastMessage.textContent = message;
        
        // Set icon and color based on type
        toast.className = 'toast';
        if (type === 'error') {
            toast.classList.add('error');
            toastIcon.className = 'fas fa-exclamation-circle';
        } else if (type === 'warning') {
            toast.classList.add('warning');
            toastIcon.className = 'fas fa-exclamation-triangle';
        } else {
            toast.classList.add('success');
            toastIcon.className = 'fas fa-check-circle';
        }
        
        // Show toast
        toast.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    } catch (error) {
        console.error('Error showing toast:', error);
        // Fallback: use alert
        alert(message);
    }
}

// Utility Functions
function initPasswordStrength() {
    try {
        const passwordInput = document.getElementById('regPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                const password = this.value;
                const strengthBar = this.parentElement.querySelector('.strength-bar');
                
                if (!strengthBar) return;
                
                let strength = 0;
                if (password.length >= 8) strength++;
                if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
                if (password.match(/[0-9]/)) strength++;
                if (password.match(/[^a-zA-Z0-9]/)) strength++;
                
                strengthBar.className = 'strength-bar';
                if (strength <= 1) {
                    strengthBar.classList.add('weak');
                } else if (strength === 2) {
                    strengthBar.classList.add('medium');
                } else {
                    strengthBar.classList.add('strong');
                }
            });
        }
    } catch (error) {
        console.error('Error initializing password strength:', error);
    }
}

function initTooltips() {
    // Initialize tooltips if needed
}

function initSmoothScroll() {
    try {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    } catch (error) {
        console.error('Error initializing smooth scroll:', error);
    }
}

function initializeCountdowns() {
    try {
        // Initialize countdown for due dates
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            const dueDate = new Date('2024-12-15');
            const today = new Date();
            const diffTime = dueDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            countdownElement.innerHTML = `<span>${diffDays}</span> hari lagi`;
        }
    } catch (error) {
        console.error('Error initializing countdowns:', error);
    }
}

function updateElement(elementId, text) {
    try {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = text;
        }
    } catch (error) {
        console.error(`Error updating element ${elementId}:`, error);
    }
}

function formatNPWP(e) {
    try {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = '';
        
        if (value.length > 2) {
            formatted += value.substring(0, 2) + '.';
            if (value.length > 5) {
                formatted += value.substring(2, 5) + '.';
                if (value.length > 8) {
                    formatted += value.substring(5, 8) + '.';
                    if (value.length > 9) {
                        formatted += value.substring(8, 9) + '-';
                        if (value.length > 12) {
                            formatted += value.substring(9, 12) + '.';
                            if (value.length > 15) {
                                formatted += value.substring(12, 15);
                            } else {
                                formatted += value.substring(9);
                            }
                        } else {
                            formatted += value.substring(9);
                        }
                    } else {
                        formatted += value.substring(8);
                    }
                } else {
                    formatted += value.substring(5);
                }
            } else {
                formatted += value.substring(2);
            }
        } else {
            formatted = value;
        }
        
        e.target.value = formatted;
    } catch (error) {
        console.error('Error formatting NPWP:', error);
    }
}

// Login/Register Navigation
function showRegister() {
    showPage('registerPage');
}

function showLogin() {
    showPage('loginPage');
}

// Logout
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        try {
            showPage('loginPage');
            showToast('Anda telah keluar dari sistem', 'info');
            
            // Reset forms
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            
            if (loginForm) loginForm.reset();
            if (registerForm) registerForm.reset();
        } catch (error) {
            console.error('Error during logout:', error);
        }
    }
}

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Error handling for unhandled errors
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showToast('Terjadi kesalahan yang tidak terduga', 'error');
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause timers
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
    } else {
        // Page is visible, resume timers
        if (currentPage === 'payment') {
            startPaymentTimer();
        }
    }
});