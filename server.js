const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 정적 파일 제공
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Gmail 전송기 설정
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER, // 환경변수에서 Gmail 주소
    pass: process.env.GMAIL_APP_PASSWORD // 환경변수에서 앱 비밀번호
  }
});

// 문의 메일 전송 API
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // 입력 검증
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: '모든 필드를 입력해주세요.' 
      });
    }

    // 이메일 옵션
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER, // 자신의 Gmail로 전송
      replyTo: email, // 문의자의 이메일로 답장 가능하도록
      subject: `[헬시푸드 문의] ${subject}`,
      html: `
        <h2>새로운 문의가 접수되었습니다</h2>
        <p><strong>이름:</strong> ${name}</p>
        <p><strong>이메일:</strong> ${email}</p>
        <p><strong>제목:</strong> ${subject}</p>
        <hr>
        <p><strong>내용:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `
    };

    // 이메일 전송
    await transporter.sendMail(mailOptions);

    res.json({ 
      success: true, 
      message: '문의가 성공적으로 전송되었습니다.' 
    });
  } catch (error) {
    console.error('이메일 전송 오류:', error);
    res.status(500).json({ 
      success: false, 
      message: '이메일 전송 중 오류가 발생했습니다.' 
    });
  }
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});
