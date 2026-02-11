document.getElementById('contact-btn').addEventListener('click', function() {
    const message = document.getElementById('message');
    message.classList.toggle('hidden');
    this.textContent = message.classList.contains('hidden') ? 'もっと詳しく知る' : '閉じる';
});