// 문의 폼 제출 처리
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const form = e.target;
    const submitButton = form.querySelector('.btn-submit');
    const messageDiv = document.getElementById('formMessage');
    
    // 폼 데이터 수집
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    // 버튼 비활성화 및 로딩 상태
    submitButton.disabled = true;
    submitButton.textContent = '전송 중...';
    messageDiv.style.display = 'none';
    
    try {
        // 서버로 요청 전송
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            // 성공 메시지 표시
            messageDiv.className = 'form-message success';
            messageDiv.textContent = data.message || '문의가 성공적으로 전송되었습니다.';
            messageDiv.style.display = 'block';
            
            // 폼 초기화
            form.reset();
        } else {
            // 오류 메시지 표시
            messageDiv.className = 'form-message error';
            messageDiv.textContent = data.message || '전송 중 오류가 발생했습니다.';
            messageDiv.style.display = 'block';
        }
    } catch (error) {
        // 네트워크 오류 처리
        console.error('오류:', error);
        messageDiv.className = 'form-message error';
        messageDiv.textContent = '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
        messageDiv.style.display = 'block';
    } finally {
        // 버튼 활성화
        submitButton.disabled = false;
        submitButton.textContent = '문의 보내기';
    }
});

// 부드러운 스크롤 (네비게이션 링크 클릭 시)
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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
