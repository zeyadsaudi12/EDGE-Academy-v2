document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-open-edge-assistant]');
    if (!trigger) return;
    event.stopImmediatePropagation();
    const button = document.getElementById('masarChatbotBtn');
    if (button && button.getAttribute('aria-expanded') !== 'true') button.click();
    if (button) document.getElementById('chatbotInput')?.focus();
});
