/**
 * Validation JavaScript File - Dr. Abdullah Safwat Clinic
 * Version: 1.0.0
 */

 (function() {
    'use strict';

    // ============================================
    // Form Validation Module
    // ============================================
    const FormValidator = {
        // Regular expressions for validation
        patterns: {
            name: /^[\u0600-\u06FF\s]{3,50}$|^[a-zA-Z\s]{3,50}$/,
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^[\d\+\-\(\)\s]{10,15}$/,
            egyptianPhone: /^(010|011|012|015)[0-9]{8}$/,
            age: /^(?:[1-9][0-9]?|1[01][0-9]|120)$/,
            date: /^\d{4}-\d{2}-\d{2}$/,
            time: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
            numbersOnly: /^[0-9]+$/,
            arabicOnly: /^[\u0600-\u06FF\s]+$/,
            englishOnly: /^[a-zA-Z\s]+$/,
            password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
            url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
            medicalRecord: /^[A-Z0-9]{6,10}$/i
        },

        // Custom validation messages
        messages: {
            name: {
                ar: 'الاسم يجب أن يكون بين 3 و 50 حرف',
                en: 'Name must be between 3 and 50 characters'
            },
            email: {
                ar: 'البريد الإلكتروني غير صحيح',
                en: 'Invalid email address'
            },
            phone: {
                ar: 'رقم الهاتف غير صحيح',
                en: 'Invalid phone number'
            },
            egyptianPhone: {
                ar: 'رقم الهاتف المصري غير صحيح (يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015)',
                en: 'Invalid Egyptian phone number'
            },
            required: {
                ar: 'هذا الحقل مطلوب',
                en: 'This field is required'
            },
            age: {
                ar: 'العمر يجب أن يكون بين 1 و 120 سنة',
                en: 'Age must be between 1 and 120'
            },
            date: {
                ar: 'التاريخ غير صحيح',
                en: 'Invalid date'
            },
            time: {
                ar: 'الوقت غير صحيح',
                en: 'Invalid time'
            },
            password: {
                ar: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حروف وأرقام',
                en: 'Password must be at least 8 characters and contain letters and numbers'
            },
            match: {
                ar: 'الحقول غير متطابقة',
                en: 'Fields do not match'
            },
            medicalRecord: {
                ar: 'رقم الملف الطبي غير صحيح',
                en: 'Invalid medical record number'
            }
        },

        // Validate single field
        validateField: function(field) {
            const value = field.value.trim();
            const rules = field.dataset.validate ? field.dataset.validate.split(' ') : [];
            const errors = [];

            // Check required
            if (field.required && !value) {
                errors.push(this.messages.required.ar);
            }

            // Apply validation rules
            if (value) {
                rules.forEach(rule => {
                    switch(rule) {
                        case 'name':
                            if (!this.patterns.name.test(value)) {
                                errors.push(this.messages.name.ar);
                            }
                            break;
                        case 'email':
                            if (!this.patterns.email.test(value)) {
                                errors.push(this.messages.email.ar);
                            }
                            break;
                        case 'phone':
                            if (!this.patterns.phone.test(value)) {
                                errors.push(this.messages.phone.ar);
                            }
                            break;
                        case 'egyptianPhone':
                            if (!this.patterns.egyptianPhone.test(value.replace(/\D/g, ''))) {
                                errors.push(this.messages.egyptianPhone.ar);
                            }
                            break;
                        case 'age':
                            if (!this.patterns.age.test(value)) {
                                errors.push(this.messages.age.ar);
                            }
                            break;
                        case 'date':
                            if (!this.isValidDate(value)) {
                                errors.push(this.messages.date.ar);
                            }
                            break;
                        case 'time':
                            if (!this.patterns.time.test(value)) {
                                errors.push(this.messages.time.ar);
                            }
                            break;
                        case 'medicalRecord':
                            if (!this.patterns.medicalRecord.test(value)) {
                                errors.push(this.messages.medicalRecord.ar);
                            }
                            break;
                        case 'minLength':
                            const min = parseInt(field.dataset.minLength);
                            if (value.length < min) {
                                errors.push(`يجب أن يكون على الأقل ${min} أحرف`);
                            }
                            break;
                        case 'maxLength':
                            const max = parseInt(field.dataset.maxLength);
                            if (value.length > max) {
                                errors.push(`يجب أن يكون على الأكثر ${max} أحرف`);
                            }
                            break;
                    }
                });
            }

            // Check match with another field
            if (field.dataset.match) {
                const matchField = document.querySelector(`[name="${field.dataset.match}"]`);
                if (matchField && value !== matchField.value) {
                    errors.push(this.messages.match.ar);
                }
            }

            return errors;
        },

        // Validate entire form
        validateForm: function(form) {
            const fields = form.querySelectorAll('input, select, textarea');
            let isValid = true;
            const errors = {};

            fields.forEach(field => {
                const fieldErrors = this.validateField(field);
                
                if (fieldErrors.length > 0) {
                    isValid = false;
                    errors[field.name] = fieldErrors;
                    this.showFieldError(field, fieldErrors);
                } else {
                    this.clearFieldError(field);
                }
            });

            return {
                isValid: isValid,
                errors: errors
            };
        },

        // Show field error
        showFieldError: function(field, errors) {
            this.clearFieldError(field);
            
            const formGroup = field.closest('.form-group') || field.parentElement;
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            
            errors.forEach(error => {
                const errorItem = document.createElement('p');
                errorItem.textContent = error;
                errorItem.style.margin = '2px 0';
                errorDiv.appendChild(errorItem);
            });

            formGroup.appendChild(errorDiv);
            field.classList.add('error');
        },

        // Clear field error
        clearFieldError: function(field) {
            const formGroup = field.closest('.form-group') || field.parentElement;
            const existingError = formGroup.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
            field.classList.remove('error');
        },

        // Check if date is valid
        isValidDate: function(dateString) {
            const date = new Date(dateString);
            return date instanceof Date && !isNaN(date);
        },

        // Check if date is in the future
        isFutureDate: function(dateString) {
            const date = new Date(dateString);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return date >= today;
        },

        // Check if time is within working hours
        isWithinWorkingHours: function(timeString, day) {
            const time = timeString.split(':');
            const hour = parseInt(time[0]);
            const minute = parseInt(time[1]);

            // Working hours based on day
            if (day === 5) { // Friday (0 = Sunday, 5 = Friday)
                return (hour >= 14 && hour < 18) || (hour === 18 && minute === 0);
            } else {
                return (hour >= 16 && hour < 21) || (hour === 21 && minute === 0);
            }
        }
    };

    // ============================================
    // Appointment Form Validation
    // ============================================
    const AppointmentValidator = {
        validate: function(formData) {
            const errors = [];

            // Validate name
            if (!formData.name || formData.name.length < 3) {
                errors.push({
                    field: 'name',
                    message: 'الاسم يجب أن يكون 3 أحرف على الأقل'
                });
            }

            // Validate phone
            const phone = formData.phone.replace(/\D/g, '');
            if (!/^(010|011|012|015)[0-9]{8}$/.test(phone)) {
                errors.push({
                    field: 'phone',
                    message: 'رقم الهاتف غير صحيح'
                });
            }

            // Validate email (if provided)
            if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                errors.push({
                    field: 'email',
                    message: 'البريد الإلكتروني غير صحيح'
                });
            }

            // Validate date
            const appointmentDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (appointmentDate < today) {
                errors.push({
                    field: 'date',
                    message: 'لا يمكن حجز موعد في تاريخ سابق'
                });
            }

            // Validate day of week
            const dayOfWeek = appointmentDate.getDay();
            if (dayOfWeek === 5) { // Friday
                // Friday hours: 2 PM - 6 PM
                const time = formData.time.split(':');
                const hour = parseInt(time[0]);
                if (hour < 14 || hour >= 18) {
                    errors.push({
                        field: 'time',
                        message: 'مواعيد الجمعة من 2 م إلى 6 م'
                    });
                }
            } else {
                // Other days: 4 PM - 9 PM
                const time = formData.time.split(':');
                const hour = parseInt(time[0]);
                if (hour < 16 || hour >= 21) {
                    errors.push({
                        field: 'time',
                        message: 'مواعيد العمل من 4 م إلى 9 م'
                    });
                }
            }

            return {
                isValid: errors.length === 0,
                errors: errors
            };
        },

        // Check for duplicate appointments
        checkDuplicate: async function(formData) {
            // This would typically be an API call to check existing appointments
            // For now, we'll simulate with localStorage
            const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
            
            const duplicate = appointments.some(apt => 
                apt.date === formData.date && 
                apt.time === formData.time &&
                apt.phone === formData.phone
            );

            return duplicate;
        },

        // Save appointment
        saveAppointment: function(formData) {
            const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
            
            const newAppointment = {
                id: Date.now(),
                ...formData,
                createdAt: new Date().toISOString(),
                status: 'pending'
            };

            appointments.push(newAppointment);
            localStorage.setItem('appointments', JSON.stringify(appointments));

            return newAppointment;
        }
    };

    // ============================================
    // Contact Form Validation
    // ============================================
    const ContactValidator = {
        validate: function(formData) {
            const errors = [];

            // Name validation
            if (!formData.name || formData.name.length < 3) {
                errors.push({
                    field: 'name',
                    message: 'الاسم يجب أن يكون 3 أحرف على الأقل'
                });
            }

            // Email validation
            if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                errors.push({
                    field: 'email',
                    message: 'البريد الإلكتروني غير صحيح'
                });
            }

            // Message validation
            if (!formData.message || formData.message.length < 10) {
                errors.push({
                    field: 'message',
                    message: 'الرسالة يجب أن تكون 10 أحرف على الأقل'
                });
            }

            // Phone validation (optional)
            if (formData.phone && !/^[\d\+\-\(\)\s]{10,}$/.test(formData.phone)) {
                errors.push({
                    field: 'phone',
                    message: 'رقم الهاتف غير صحيح'
                });
            }

            return {
                isValid: errors.length === 0,
                errors: errors
            };
        },

        // Send contact message
        sendMessage: async function(formData) {
            // This would typically be an API call
            // For now, we'll simulate
            console.log('Sending message:', formData);
            
            // Save to localStorage for demo
            const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            messages.push({
                id: Date.now(),
                ...formData,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('contactMessages', JSON.stringify(messages));

            return { success: true };
        }
    };

    // ============================================
    // Input Formatting
    // ============================================
    const InputFormatter = {
        // Format phone number as Egyptian format
        formatEgyptianPhone: function(value) {
            const numbers = value.replace(/\D/g, '');
            if (numbers.length <= 3) {
                return numbers;
            } else if (numbers.length <= 7) {
                return numbers.slice(0, 3) + '-' + numbers.slice(3);
            } else {
                return numbers.slice(0, 3) + '-' + numbers.slice(3, 7) + '-' + numbers.slice(7, 11);
            }
        },

        // Format medical record number
        formatMedicalRecord: function(value) {
            return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        },

        // Format date as YYYY-MM-DD
        formatDate: function(value) {
            const date = new Date(value);
            if (isNaN(date)) return value;
            
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            
            return `${year}-${month}-${day}`;
        },

        // Format time as HH:MM
        formatTime: function(value) {
            const time = value.split(':');
            if (time.length === 2) {
                const hours = String(parseInt(time[0])).padStart(2, '0');
                const minutes = String(parseInt(time[1])).padStart(2, '0');
                return `${hours}:${minutes}`;
            }
            return value;
        },

        // Remove diacritics from Arabic text
        removeDiacritics: function(text) {
            const diacritics = /[\u0617-\u061A\u064B-\u0652]/g;
            return text.replace(diacritics, '');
        }
    };

    // ============================================
    // Initialize Validation on Forms
    // ============================================
    function initFormValidation() {
        const forms = document.querySelectorAll('form[data-validate]');

        forms.forEach(form => {
            // Real-time validation on input
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    FormValidator.validateField(this);
                });

                input.addEventListener('input', function() {
                    if (this.classList.contains('error')) {
                        FormValidator.validateField(this);
                    }
                });

                // Format input on input
                if (input.dataset.format) {
                    input.addEventListener('input', function(e) {
                        const originalValue = this.value;
                        let formattedValue = originalValue;

                        switch(this.dataset.format) {
                            case 'phone':
                                formattedValue = InputFormatter.formatEgyptianPhone(originalValue);
                                break;
                            case 'medicalRecord':
                                formattedValue = InputFormatter.formatMedicalRecord(originalValue);
                                break;
                            case 'date':
                                formattedValue = InputFormatter.formatDate(originalValue);
                                break;
                            case 'time':
                                formattedValue = InputFormatter.formatTime(originalValue);
                                break;
                        }

                        if (formattedValue !== originalValue) {
                            this.value = formattedValue;
                        }
                    });
                }
            });

            // Form submit handler
            form.addEventListener('submit', async function(e) {
                e.preventDefault();

                const validation = FormValidator.validateForm(this);

                if (validation.isValid) {
                    // Get form data
                    const formData = new FormData(this);
                    const data = Object.fromEntries(formData.entries());

                    // Check form type and validate accordingly
                    let result;
                    if (this.id === 'appointmentForm') {
                        // Check for duplicates
                        const isDuplicate = await AppointmentValidator.checkDuplicate(data);
                        if (isDuplicate) {
                            showNotification('يوجد حجز مسبق في هذا الموعد', 'error');
                            return;
                        }

                        result = AppointmentValidator.validate(data);
                        if (result.isValid) {
                            AppointmentValidator.saveAppointment(data);
                            showNotification('تم حجز الموعد بنجاح', 'success');
                            this.reset();
                        }
                    } else if (this.id === 'contactForm') {
                        result = ContactValidator.validate(data);
                        if (result.isValid) {
                            await ContactValidator.sendMessage(data);
                            showNotification('تم إرسال الرسالة بنجاح', 'success');
                            this.reset();
                        }
                    }

                    if (result && !result.isValid) {
                        // Show validation errors
                        result.errors.forEach(error => {
                            const field = this.querySelector(`[name="${error.field}"]`);
                            if (field) {
                                FormValidator.showFieldError(field, [error.message]);
                            }
                        });
                    }
                }
            });
        });
    }

    // ============================================
    // Show Notification
    // ============================================
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ============================================
    // Add validation styles
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        .field-error {
            color: #ef4444;
            font-size: 12px;
            margin-top: 5px;
            padding: 5px 10px;
            background: rgba(239, 68, 68, 0.1);
            border-radius: 5px;
            border-right: 2px solid #ef4444;
        }

        input.error,
        select.error,
        textarea.error {
            border-color: #ef4444 !important;
            background: rgba(239, 68, 68, 0.05);
        }

        .notification {
            position: fixed;
            top: 20px;
            left: 20px;
            padding: 15px 25px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            transform: translateX(-400px);
            transition: transform 0.3s ease;
            z-index: 9999;
            border-right: 4px solid;
        }

        .notification.show {
            transform: translateX(0);
        }

        .notification.success {
            border-right-color: #10b981;
        }

        .notification.success i {
            color: #10b981;
        }

        .notification.error {
            border-right-color: #ef4444;
        }

        .notification.error i {
            color: #ef4444;
        }

        .notification.info {
            border-right-color: #3b82f6;
        }

        .notification.info i {
            color: #3b82f6;
        }

        .notification i {
            font-size: 20px;
        }

        .notification span {
            font-size: 14px;
            font-weight: 600;
        }

        @media (max-width: 768px) {
            .notification {
                left: 10px;
                right: 10px;
                width: auto;
            }
        }
    `;

    document.head.appendChild(style);

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        initFormValidation();
    });

})();