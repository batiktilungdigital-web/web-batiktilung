// =========================================
// Batik Tilung - Landing Page Scripts
// =========================================

document.addEventListener('DOMContentLoaded', function () {
    const qrDialog = document.getElementById('qr-promo');
    const customerForm = document.getElementById('customer-form');
    const qrError = document.getElementById('qr-error');
    const qrTrialMessage = document.getElementById('qr-trial-message');
    const qrSubmitStatus = document.getElementById('qr-submit-status');
    const qrReviewFallback = document.getElementById('qr-review-fallback');
    const sheetSubmitFrame = document.getElementById('sheet-submit-frame');
    const qrSubmitButton = document.querySelector('.qr-submit');
    const urlParams = new URLSearchParams(window.location.search);
    const isTrial = urlParams.get('trial') === '1';
    const sheetsWebAppUrl = 'https://script.google.com/macros/s/AKfycbwgsjWAtVQUqsCNN8Kr-LLfQrMkOObjOyuo-lLSSlanJzsGXL4RUnvAp0Dw1azMDFsV/exec';
    const googleReviewUrl = 'https://search.google.com/local/writereview?placeid=ChIJg3RqtTyz_C0R8OLaJLQpAbU';
    let reviewWindow = null;
    let submissionPending = false;
    let submitFrameInitialized = false;
    let submissionTimer = 0;

    if (qrDialog && urlParams.get('source') === 'qr') {
        qrDialog.showModal();
    }

    if (qrDialog) {
        qrDialog.querySelectorAll('[data-close-qr]').forEach(function (button) {
            button.addEventListener('click', function () {
                qrDialog.close();
            });
        });

        qrDialog.addEventListener('click', function (event) {
            if (event.target === qrDialog) {
                qrDialog.close();
            }
        });
    }

    const numericInputs = document.querySelectorAll(
        '[name="customerNumber"], [name="productCount"], [name="visitCount"], [name="totalSpend"]'
    );
    numericInputs.forEach(function (input) {
        input.addEventListener('input', function () {
            const digits = this.value.replace(/\D/g, '');
            this.value = this.name === 'totalSpend'
                ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
                : digits;
        });
    });

    qrSubmitButton.disabled = true;
    sheetSubmitFrame.addEventListener('load', function () {
        if (!submitFrameInitialized) {
            submitFrameInitialized = true;
            qrSubmitButton.disabled = false;
            return;
        }

        if (!submissionPending) {
            return;
        }

        submissionPending = false;
        window.clearTimeout(submissionTimer);
        qrSubmitButton.disabled = false;

        if (reviewWindow && !reviewWindow.closed) {
            reviewWindow.location.href = googleReviewUrl;
            qrSubmitStatus.textContent = 'Data berhasil dikirim. Google Review dibuka di tab baru.';
        } else {
            qrSubmitStatus.textContent = 'Data berhasil dikirim, tetapi tab Google Review diblokir browser. Gunakan tautan berikut.';
            qrReviewFallback.hidden = false;
        }
        qrSubmitStatus.hidden = false;
    });
    sheetSubmitFrame.src = 'about:blank';

    if (customerForm) {
        customerForm.addEventListener('submit', function (event) {
            if (isTrial) {
                event.preventDefault();
                qrTrialMessage.textContent = 'Simulasi berhasil. Tidak ada data pelanggan yang dikirim ke spreadsheet atau Google.';
                qrTrialMessage.hidden = false;
                return;
            }

            event.preventDefault();

            if (!sheetsWebAppUrl) {
                qrError.textContent = 'Form belum terhubung ke Google Sheets. Admin perlu memasang URL Web App Apps Script terlebih dahulu.';
                qrError.hidden = false;
                return;
            }

            if (!customerForm.reportValidity()) {
                return;
            }

            qrError.hidden = true;
            qrSubmitStatus.hidden = true;
            qrReviewFallback.hidden = true;
            qrSubmitStatus.textContent = 'Mengirim data pelanggan...';
            qrSubmitStatus.hidden = false;
            qrSubmitButton.disabled = true;
            reviewWindow = window.open('about:blank', '_blank');
            customerForm.action = sheetsWebAppUrl;
            const totalSpend = customerForm.elements.totalSpend;
            totalSpend.value = totalSpend.value.replace(/\D/g, '');
            submissionPending = true;
            customerForm.submit();

            submissionTimer = window.setTimeout(function () {
                if (!submissionPending) {
                    return;
                }

                submissionPending = false;
                qrSubmitButton.disabled = false;
                if (reviewWindow && !reviewWindow.closed) {
                    reviewWindow.close();
                }
                qrSubmitStatus.hidden = true;
                qrError.textContent = 'Pengiriman belum mendapat konfirmasi. Periksa koneksi dan coba lagi sebelum mengirim ulang.';
                qrError.hidden = false;
            }, 30000);
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', function () {
            const isOpen = navMenu.classList.contains('open');
            navMenu.classList.toggle('open');
            mobileBtn.setAttribute('aria-expanded', !isOpen);
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('open');
                mobileBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');

            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(function (otherItem) {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- Scroll to Top Button ---
    const scrollTopBtn = document.getElementById('scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });

        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

    function setActiveLink() {
        let current = '';
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);
    setActiveLink();

});