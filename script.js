/* 
    ============================================
    PRICING CARD INTERACTIVE FUNCTIONALITY
    ============================================
    This JavaScript file handles all interactive behaviors
    for the pricing card component, including button clicks
    and keyboard accessibility.
*/

/* 
    DOMContentLoaded Event Listener
    Waits for the HTML document to be fully loaded and parsed
    before executing JavaScript code. This ensures all elements
    exist before we try to interact with them.
*/
document.addEventListener('DOMContentLoaded', function() {
    /* 
        Button Selection
        Finds the primary button element using its CSS class
        This is the "Start Trial" button in the pricing card
    */
    const button = document.querySelector('.btn-primary');
    
    /* 
        Safety Check
        Verifies that the button element exists before trying
        to add event listeners. Prevents errors if button is missing.
    */
    if (button) {
        /* 
            ============================================
            CLICK EVENT HANDLER
            ============================================
        */
        
        /* 
            Click Event Listener
            Attaches a function that runs when the button is clicked
            Provides interactive functionality to the button
        */
        button.addEventListener('click', function(e) {
            /* 
                Prevent Default Behavior
                Stops the browser's default button behavior
                Useful if button is inside a form (prevents form submission)
            */
            e.preventDefault();
            
            /* 
                ============================================
                VISUAL FEEDBACK - LOADING STATE
                ============================================
                Changes button appearance to show it's processing
                Provides immediate feedback to user that click was registered
            */
            
            /* Changes button text to indicate processing */
            button.textContent = 'Processing...';
            
            /* 
                Disables Button
                Prevents multiple clicks while processing
                Also changes cursor style automatically
            */
            button.disabled = true;
            
            /* 
                Reduces Opacity
                Makes button appear dimmed/grayed out
                Visual indicator that button is temporarily unavailable
            */
            button.style.opacity = '0.7';
            
            /* 
                Changes Cursor
                Shows "not-allowed" cursor on hover
                Reinforces that button is disabled
            */
            button.style.cursor = 'not-allowed';
            
            /* 
                ============================================
                SIMULATE API CALL OR FORM SUBMISSION
                ============================================
                setTimeout simulates an asynchronous operation
                (like sending data to a server)
                In a real application, this would be an actual API call
            */
            setTimeout(function() {
                /* 
                    Success Message
                    Shows alert to user (in real app, this might be
                    a toast notification or redirect to success page)
                */
                alert('Thank you! Your trial has started.');
                
                /* 
                    ============================================
                    RESET BUTTON TO ORIGINAL STATE
                    ============================================
                    Restores button to its original appearance
                    and functionality after processing completes
                */
                
                /* Restores original button text */
                button.textContent = 'Start Trial';
                
                /* Re-enables button for future clicks */
                button.disabled = false;
                
                /* Restores full opacity */
                button.style.opacity = '1';
                
                /* Restores pointer cursor */
                button.style.cursor = 'pointer';
            }, 1000); /* 1000ms = 1 second delay to simulate processing */
        });
        
        /* 
            ============================================
            KEYBOARD ACCESSIBILITY
            ============================================
            Allows users to activate button using keyboard
            Critical for accessibility and users who can't use a mouse
        */
        
        /* 
            Keydown Event Listener
            Listens for keyboard key presses on the button
            Supports both Enter key and Spacebar (standard button activation keys)
        */
        button.addEventListener('keydown', function(e) {
            /* 
                Check for Enter or Space Key
                These are the standard keys for activating buttons
                according to accessibility guidelines (WCAG)
            */
            if (e.key === 'Enter' || e.key === ' ') {
                /* 
                    Prevent Default Behavior
                    Stops default action (like scrolling for Spacebar)
                */
                e.preventDefault();
                
                /* 
                    Trigger Click
                    Programmatically clicks the button
                    This runs the same click handler defined above
                    Ensures keyboard and mouse users get same experience
                */
                button.click();
            }
        });
    }
});

