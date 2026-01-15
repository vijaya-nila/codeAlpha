
        const initialView = document.getElementById('initialView');
        const openBtn = document.getElementById('openBtn');
        const calculator = document.getElementById('calculator');
        const display = document.getElementById('display');

       
        let currentInput = '0';
        let shouldResetDisplay = false;

        
        openBtn.addEventListener('click', function() {
            
            initialView.classList.add('hidden');

            setTimeout(() => {
                calculator.classList.add('show');
            }, 300);
        });

        
        function updateDisplay() {
            
            display.classList.add('updating');
            setTimeout(() => {
                display.textContent = currentInput || '0';
                display.classList.remove('updating');
            }, 50);
        }
        function appendToDisplay(value) {
            if (shouldResetDisplay) {
                currentInput = '';
                shouldResetDisplay = false;
            }

            
            if (value === '.' && currentInput.includes('.')) {
                return;
            }

           
            if (currentInput === '0' && value !== '.') {
                currentInput = value;
            } else {
                currentInput += value;
            }

            updateDisplay();
        }

       
        function clearDisplay() {
            currentInput = '0';
            shouldResetDisplay = false;
            updateDisplay();
        }

     
        function deleteLast() {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

             function calculate() {
            try {
                
                let expression = currentInput
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/');

                if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
                    throw new Error('Invalid characters');
                }

                
                let result = Function('"use strict"; return (' + expression + ')')();

               
                if (isNaN(result) || !isFinite(result)) {
                    throw new Error('Invalid calculation');
                }

                
                if (result % 1 !== 0) {
                    result = parseFloat(result.toFixed(10));
                }

                currentInput = result.toString();
                shouldResetDisplay = true;
                updateDisplay();

            } catch (error) {
              
                alert('Invalid calculation. Please enter valid data.');
               
                currentInput = '0';
                shouldResetDisplay = false;
                updateDisplay();
            }
        }

        
        document.addEventListener('keydown', function(event) {
            
            const key = event.key;

            
            if (key >= '0' && key <= '9') {
                appendToDisplay(key);
                event.preventDefault();
            }
           
            else if (key === '.') {
                appendToDisplay('.');
                event.preventDefault();
            }
           
            else if (key === '+') {
                appendToDisplay('+');
                event.preventDefault();
            }
            else if (key === '-') {
                appendToDisplay('-');
                event.preventDefault();
            }
            else if (key === '*') {
                appendToDisplay('*');
                event.preventDefault();
            }
            else if (key === '/') {
                appendToDisplay('/');
                event.preventDefault();
            }
           
            else if (key === 'Enter') {
                calculate();
                event.preventDefault();
            }
          
            else if (key === 'Backspace') {
                deleteLast();
                event.preventDefault();
            }
           
            else if (key === 'Escape') {
                clearDisplay();
                event.preventDefault();
            }
        });

    
        updateDisplay();
