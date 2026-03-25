$(document).ready(function() {
    // 1. Initialize Bootstrap Tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // 2. Initialize Bootstrap Popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Form Validation logic
    var forms = document.querySelectorAll('.needs-validation')
    Array.prototype.slice.call(forms)
      .forEach(function (form) {
        form.addEventListener('submit', function (event) {
          if (!form.checkValidity()) {
            event.preventDefault()
            event.stopPropagation()
          } else {
            event.preventDefault();
            alert('Form submitted successfully!');
            form.reset();
            form.classList.remove('was-validated');
            return;
          }
          form.classList.add('was-validated')
        }, false)
      })

    // 4. jQuery - Show/Hide Element
    $('.jqq-toggle-btn').on('click', function() {
        $('.jqq-secret-msg').fadeToggle(400); // animates show/hide
    });

    // 5. jQuery - Hover Event handling
    $('.jqq-box').hover(
        function() {
            // mouseenter
            $(this).removeClass('bg-white').addClass('bg-primary text-white');
            $(this).find('.jqq-text').removeClass('text-muted').addClass('text-white');
        },
        function() {
            // mouseleave
            $(this).removeClass('bg-primary text-white').addClass('bg-white');
            $(this).find('.jqq-text').removeClass('text-white').addClass('text-muted');
        }
    );

    // 6. jQuery - Trigger Dynamic Modal
    $('.trigger-dynamic-modal').on('click', function(e) {
        e.preventDefault();
        
        let dynamicContent = `
        <div class="modal fade" id="dynamicModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">Dynamically Loaded Modal</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <p>This modal was created and triggered entirely via jQuery when you clicked the button!</p>
                    </div>
                </div>
            </div>
        </div>`;
        
        if ($('#dynamicModal').length === 0) {
            $('body').append(dynamicContent);
        }
        
        // Trigger modal using Bootstrap's JS API
        let dynModalElement = document.getElementById('dynamicModal');
        let dynModal = new bootstrap.Modal(dynModalElement);
        dynModal.show();
    });
});
