      document.addEventListener('DOMContentLoaded', function () {
            const loginForm = document.getElementById('loginForm');
            const signupForm = document.getElementById('signupForm');
            const switchToSignUp = document.getElementById('switchToSignUp');
            const switchToLogin = document.getElementById('switchToLogin');
            const successMessage = document.getElementById('successMessage');

           //this part is responsable to swich between login and sign in 
           switchToSignUp.addEventListener('click',()=>{ 
             loginForm.style.display='none';
             signupForm.style.display='block';
             console.log('ok');
           })
             switchToLogin.addEventListener('click',()=>{ 
             signupForm.style.display='none';
             loginForm.style.display='block';
            
           })


            // Form submission handlers
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                // Basic validation
                if (!email || !password) {
                    alert('Please fill in all fields');
                    return;
                }
                validateUser(email, password)

            });
            
              
        async function validateUser(email, password) {
            try {
                const response = await fetch('/Auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                if (!response.ok) {
                    throw new Error('Validation failed');
                }

                const result = await response.json();
                console.log(result);

                if (result.success) {
                    alert('Validation successful!');
                    showSuccessMessage('Login successful!');
                    window.location.href='/index.html';
                } else {
                    alert('Validation failed: ' + result.message);
                }

            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred while validating credentials.');
            }
        }





            signupForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('signupEmail').value;
                const location = document.getElementById('location').value;
                const password = document.getElementById('signupPassword').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                
                // Validation
                if (!validateSignupForm(firstName, lastName, email, location, password, confirmPassword)) {
                    return;
                }
                handleSignUp({firstName, lastName, email, location, password})
                

                 
                

            });



            async function handleSignUp(form) {
            try {
                const response = await fetch('/Auth/signup', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(form)
                });

                if (!response.ok) {
                    throw new Error('Sign-up failed');
                }

                const result = await response.json();
                console.log(result);

                if (result.success) {
                showSuccessMessage('Account created successfully!');
                    navigateToLoginPage(); // Navigate to the login page after sign-up
                    return true; // Return true to indicate success
                } else {
                    alert('Sign-up failed: ' + result.message);
                    return false; // Return false to indicate failure
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred while signing up.');
                return false; // Return false to indicate failure
            }
                }

            // Form validation function
            function validateSignupForm(firstName, lastName, email, location, password, confirmPassword) {
                // Check if all fields are filled
                if (!firstName || !lastName || !email || !location || !password || !confirmPassword) {
                    alert('Please fill in all fields');
                    return false;
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address');
                    return false;
                }

                if (password.length < 8) {
                    alert('Password must be at least 8 characters long');
                    return false;
                }

                if (password !== confirmPassword) {
                    alert('Passwords do not match');
                    return false;
                }

                const hasUpperCase = /[A-Z]/.test(password);
                const hasLowerCase = /[a-z]/.test(password);
                const hasNumbers = /\d/.test(password);

                if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
                    alert('Password must contain at least one uppercase letter, one lowercase letter, and one number');
                    return false;
                }

                return true;
            }

            const passwordInput = document.getElementById('signupPassword');
            const confirmPasswordInput = document.getElementById('confirmPassword');

            function validatePasswordMatch() {
                if (confirmPasswordInput.value && passwordInput.value !== confirmPasswordInput.value) {
                    confirmPasswordInput.setCustomValidity('Passwords do not match');
                } else {
                    confirmPasswordInput.setCustomValidity('');
                }
            }

            passwordInput.addEventListener('input', validatePasswordMatch);
            confirmPasswordInput.addEventListener('input', validatePasswordMatch);

            // Show success message
            function showSuccessMessage(message) {
                successMessage.textContent = message;
                successMessage.classList.add('show');
                
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 3000);
            }

            // Add input validation feedback
            const inputs = document.querySelectorAll('input, select');
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'scale(1.02)';
                });
                
                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'scale(1)';
                });
            });
        });
